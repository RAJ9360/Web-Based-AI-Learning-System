import express from "express";
import OpenAI from "openai";

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

/* ================= AI TOPIC EXTRACTOR ================= */
const extractTopics = async (message) => {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: `
Extract main learning topics from the user message.

Return ONLY JSON array.

Example:
Input: "learn foreach loop"
Output: ["foreach loop"]

Rules:
- Extract only meaningful technical topics
- Max 3 topics
- Keep topics short
- No explanation text
`
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    let content = response.choices[0].message.content.trim();

    content = content.replace(/```json/gi, "").replace(/```/g, "");

    return JSON.parse(content);

  } catch (err) {
    console.log("Topic extraction failed");
    return ["general"];
  }
};

router.post("/", async (req, res) => {
  try {
    const { message, mode } = req.body;

    if (!message) {
      return res.status(400).json({
        reply: "Message is required."
      });
    }

    const lowerMsg = message.toLowerCase();

    console.log("MODE:", mode);
    console.log("MESSAGE:", message);

    /* ================= QUIZ MODE ================= */
    if (mode === "quiz") {
      const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: `
User is solving a quiz question.

STRICT RULES:
- DO NOT give answer
- DO NOT reveal correct option

ONLY give:

💡 Hint (step-by-step)
📘 Explanation (step-by-step)
`
          },
          {
            role: "user",
            content: message
          }
        ]
      });

      let reply = response.choices[0].message.content;

      reply = reply
        .replace(/Step\s*1:/gi, "\nStep 1:")
        .replace(/Step\s*2:/gi, "\nStep 2:")
        .replace(/Step\s*3:/gi, "\nStep 3:")
        .replace(/Step\s*4:/gi, "\nStep 4:");

      return res.json({ reply });
    }

    /* ===== BLOCK DIRECT ANSWER ===== */
    const blockedWords = [
      "correct answer",
      "give answer",
      "which option",
      "final answer",
      "solution",
      "tell the answer"
    ];

    if (blockedWords.some(word => lowerMsg.includes(word))) {
      return res.json({
        reply: `❌ I cannot reveal the answer.

💡 Hint

Step 1:
Focus on logic

Step 2:
Break into steps

📘 Explanation

Step 1:
Trace execution

Step 2:
Analyze carefully`
      });
    }

    /* ================= LEARNING MODE ================= */

    // 🔥 AI topic detection
    const detectedTopics = await extractTopics(message);

    console.log("DETECTED TOPICS:", detectedTopics);

    /* ================= AI EXPLANATION ================= */
    const aiResponse = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      messages: [
        {
          role: "system",
          content: `
You are a helpful AI tutor.

Explain topics clearly and simply.

Format:

📘 Concept Explanation

Step 1:
...

Step 2:
...

Step 3:
...

💡 Improvement Tips

Step 1:
...

Step 2:
...

Step 3:
...
`
        },
        {
          role: "user",
          content: `Explain these topics: ${detectedTopics.join(", ")}`
        }
      ]
    });

    let explanation = aiResponse.choices[0].message.content;

    explanation = explanation
      .replace(/Step\s*1:/gi, "\nStep 1:")
      .replace(/Step\s*2:/gi, "\nStep 2:")
      .replace(/Step\s*3:/gi, "\nStep 3:");

    /* ================= DYNAMIC VIDEOS ================= */
    const videos = detectedTopics.map((t) => {
      const search = t.replace(/\s+/g, "+");
      return `▶ https://www.youtube.com/results?search_query=${search}+tutorial`;
    });

    return res.json({
      reply: `📉 Weak Areas:

${detectedTopics.map(t => `❌ ${t}`).join("\n")}

${explanation}

🎥 Recommended Learning Resources:

${videos.join("\n")}`
    });

  } catch (error) {
    console.error("Chat API Error:", error);

    res.status(500).json({
      reply: "⚠ AI assistant is temporarily unavailable."
    });
  }
});

export default router;