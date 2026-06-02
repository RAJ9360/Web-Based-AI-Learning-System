import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./AIResult.css";

function AIResult() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 UPDATED: include detailed quiz data
  const {
    score,
    total,
    topic,
    level,
    timeTaken,
    wrongQuestions,
    correctQuestions
  } = location.state || {};

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔥 VERY IMPORTANT FIX (MODE RESET)
  useEffect(() => {
    localStorage.setItem("chatMode", "learning");   // ✅ FIXED
    localStorage.setItem("chatTopic", topic || ""); // optional improvement
  }, [topic]);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/analysis",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              score,
              total,
              topic,
              level,
              timeTaken,
              wrongQuestions,
              correctQuestions
            })
          }
        );

        const data = await response.json();
        setAnalysis(data);
      } catch (error) {
        console.error("Failed to load analysis");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [score, total, topic, level, timeTaken, wrongQuestions, correctQuestions]);

  if (loading) {
    return (
      <div className="ai-page">
        <h2>Generating AI Analysis 🤖...</h2>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="ai-page">
        <h2>Failed to generate analysis.</h2>
      </div>
    );
  }

  return (
    <div className="ai-page">

      <div className="ai-header">
        <h1>AI Learning Analysis 🤖</h1>
        <p>Personalized performance report</p>
      </div>

      <div className="ai-overview">
        <div className="ai-card">
          <h3>Accuracy</h3>
          <div className="circle blue">{analysis.accuracy}%</div>
        </div>

        <div className="ai-card">
          <h3>Speed</h3>
          <div className="circle green">{analysis.speed}%</div>
        </div>

        <div className="ai-card">
          <h3>Consistency</h3>
          <div className="circle purple">{analysis.consistency}%</div>
        </div>
      </div>

      <div className="level-card">
        <h2>Your AI Level</h2>
        <div className="level-badge">{analysis.level}</div>
      </div>

      <div className="ai-grid">

        <div className="ai-box">
          <h3>💪 Strengths</h3>
          <ul>
            {analysis.strengths?.map((s, i) => (
              <li key={i}>✅ {s}</li>
            ))}
          </ul>
        </div>

        <div className="ai-box">
          <h3>⚠ Weaknesses</h3>
          <ul>
            {analysis.weaknesses?.map((w, i) => (
              <li key={i}>❌ {w}</li>
            ))}
          </ul>
        </div>

      </div>

      <div className="suggestion-card">
        <h3>🤖 AI Suggestions</h3>
        <div className="suggestion-grid">
          {analysis.suggestions?.map((s, i) => (
            <div key={i} className="suggestion-item">
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="ai-actions">
        <button onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>

        <button
          className="secondary"
          onClick={() => navigate("/quiz")}
        >
          Retry Quiz
        </button>
      </div>

    </div>
  );
}

export default AIResult;