import express from "express";
import OpenAI from "openai";

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

router.post("/", async (req, res) => {
  try {
    const {
      score,
      total,
      topic,
      level,
      timeTaken,
      wrongQuestions,
      correctQuestions
    } = req.body;

    const percentage = Math.round((score / total) * 100);

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      messages: [
        {
          role: "system",
          content: `
You are an AI performance analyst.

Analyze student quiz performance deeply.

Return ONLY valid JSON in this format:

{
  "accuracy": number,
  "speed": number,
  "consistency": number,
  "level": "Beginner/Intermediate/Advanced",
  "strengths": ["item1","item2"],
  "weaknesses": ["item1","item2"],
  "suggestions": ["item1","item2","item3"]
}

Rules:
- Strengths MUST be based on correct answers
- Weaknesses MUST be based on wrong answers
- Suggestions MUST target weaknesses
- Give realistic values (not random)
- No explanation text outside JSON
`
        },
        {
          role: "user",
          content: `
Topic: ${topic}
Score: ${score}/${total}
Percentage: ${percentage}%
Level: ${level}
Time Taken: ${timeTaken} seconds

Correct Questions:
${(correctQuestions || []).join("\n")}

Wrong Questions:
${(wrongQuestions || []).join("\n")}
`
        }
      ]
    });

    let content = response.choices[0].message.content.trim();

    // 🔥 SAFE JSON PARSE
    const start = content.indexOf("{");
    const end = content.lastIndexOf("}");

    if (start === -1 || end === -1) {
      return res.status(500).json({ error: "Invalid AI response" });
    }

    const jsonString = content.substring(start, end + 1);

    let parsed;

    try {
      parsed = JSON.parse(jsonString);
    } catch (err) {
      console.error("JSON Parse Error:", err);
      return res.status(500).json({ error: "JSON parsing failed" });
    }

    res.json(parsed);

  } catch (error) {
    console.error("Analysis Error:", error.message);
    res.status(500).json({ error: "AI analysis failed" });
  }
});

export default router;