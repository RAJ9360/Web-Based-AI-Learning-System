import { useEffect, useState } from "react";
import "./Progress.css";

function Progress() {
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔥 VERY IMPORTANT FIX (CHATBOT MODE RESET)
    localStorage.setItem("chatMode", "learning");

    const fetchProgress = async () => {
      try {
        const userId = localStorage.getItem("userId");

        if (!userId) {
          console.error("No userId found");
          setLoading(false);
          return;
        }

        const response = await fetch(
          `http://localhost:5000/api/progress/${userId}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch progress");
        }

        const data = await response.json();

        // 🔥 SAFE DEFAULTS
        const safeData = {
          level: data.level || "Beginner",
          xp: data.xp || 0,
          next_level_xp: data.next_level_xp || 100,
          streak: data.streak || 0,
          completed: data.completed || 0,
          accuracy: data.accuracy || 0,
          speed: data.speed || 0,
          consistency: data.consistency || 0,
          skills: data.skills || []
        };

        setProgressData(safeData);

      } catch (error) {
        console.error("Progress load failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) {
    return (
      <div className="progress-page">
        <h2>Loading Progress 📊...</h2>
      </div>
    );
  }

  if (!progressData) {
    return (
      <div className="progress-page">
        <h2>Failed to load progress.</h2>
      </div>
    );
  }

  // 🔥 FIXED: prevent overflow
  const xpPercent =
    progressData.next_level_xp > 0
      ? Math.min(
          (progressData.xp / progressData.next_level_xp) * 100,
          100
        )
      : 0;

  return (
    <div className="progress-page">

      {/* Header */}
      <div className="progress-header">
        <h1>Your Learning Progress 📊</h1>
        <p>Track growth and performance powered by AI</p>
      </div>

      {/* Top Stats */}
      <div className="progress-stats">
        <div className="stat-card">
          <h3>🔥 Streak</h3>
          <p>{progressData.streak} Days</p>
        </div>

        <div className="stat-card">
          <h3>📘 Completed</h3>
          <p>{progressData.completed} Quizzes</p>
        </div>

        <div className="stat-card">
          <h3>🏆 Level</h3>
          <p>{progressData.level}</p>
        </div>
      </div>

      {/* XP Bar */}
      <div className="xp-card">
        <h3>🎯 Level Progress</h3>
        <div className="xp-info">
          <span>{progressData.xp} XP</span>
          <span>{progressData.next_level_xp} XP</span>
        </div>
        <div className="xp-bar">
          <div
            className="xp-fill"
            style={{ width: `${xpPercent}%` }}
          ></div>
        </div>
      </div>

      {/* Performance */}
      <div className="performance-grid">
        <div className="perf-card blue">
          <h4>Accuracy</h4>
          <p>{progressData.accuracy}%</p>
        </div>

        <div className="perf-card green">
          <h4>Speed</h4>
          <p>{progressData.speed}%</p>
        </div>

        <div className="perf-card purple">
          <h4>Consistency</h4>
          <p>{progressData.consistency}%</p>
        </div>
      </div>

      {/* Skills */}
      <div className="skill-card">
        <h3>📚 Skill Growth</h3>

        {progressData.skills.length === 0 ? (
          <p>No skill data available yet.</p>
        ) : (
          progressData.skills.map((skill, i) => (
            <div key={i} className="skill-row">
              <span>{skill.name}</span>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: `${skill.value}%` }}
                ></div>
              </div>
              <span>{skill.value}%</span>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Progress;