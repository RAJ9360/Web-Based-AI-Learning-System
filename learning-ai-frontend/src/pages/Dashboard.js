import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  // 🔥 FIX → Reset chatbot completely when entering dashboard
  useEffect(() => {
    localStorage.setItem("chatMode", "learning");
    localStorage.removeItem("chatTopic"); // ✅ IMPORTANT FIX
    console.log("DASHBOARD MODE SET: learning");
  }, []);

  // 🔥 When user clicks any subject
  const startQuiz = (category, topic) => {
    navigate("/levels", {
      state: {
        topic: topic
      }
    });
  };

  return (
    <div className="dashboard-page">

      {/* Header */}
      <div className="dashboard-top">
        <h1>AI Learning Dashboard 🤖</h1>
        <p>Choose your learning path and master your skills</p>
      </div>

      {/* Programming */}
      <section className="dash-section">
        <h2>📘 Programming</h2>
        <div className="card-grid">
          <div className="dash-card" onClick={() => startQuiz("programming", "java")}>
            <span>☕</span>
            <h3>Java</h3>
            <p>OOP, Core Java, Advanced</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("programming", "python")}>
            <span>🐍</span>
            <h3>Python</h3>
            <p>AI, ML, Data Science</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("programming", "javascript")}>
            <span>⚡</span>
            <h3>JavaScript</h3>
            <p>Frontend & Backend</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("programming", "cpp")}>
            <span>💎</span>
            <h3>C++</h3>
            <p>DSA, Competitive Coding</p>
          </div>
        </div>
      </section>

      {/* CS Core */}
      <section className="dash-section">
        <h2>💻 CS Core</h2>
        <div className="card-grid">
          <div className="dash-card" onClick={() => startQuiz("core", "dbms")}>
            <span>🗄️</span>
            <h3>DBMS</h3>
            <p>SQL, NoSQL, Design</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("core", "os")}>
            <span>🧬</span>
            <h3>Operating System</h3>
            <p>Memory, CPU, Threads</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("core", "cn")}>
            <span>🌐</span>
            <h3>Computer Networks</h3>
            <p>Protocols, OSI, TCP/IP</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("core", "dsa")}>
            <span>📊</span>
            <h3>DSA</h3>
            <p>Algorithms, Structures</p>
          </div>
        </div>
      </section>

      {/* Aptitude */}
      <section className="dash-section">
        <h2>🧠 Aptitude</h2>
        <div className="card-grid">
          <div className="dash-card" onClick={() => startQuiz("aptitude", "maths")}>
            <span>➗</span>
            <h3>Maths</h3>
            <p>Quantitative Ability</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("aptitude", "reasoning")}>
            <span>🧩</span>
            <h3>Reasoning</h3>
            <p>Logical Thinking</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("aptitude", "logic")}>
            <span>🧠</span>
            <h3>Logical</h3>
            <p>Problem Solving</p>
          </div>
        </div>
      </section>

      {/* Interview */}
      <section className="dash-section">
        <h2>💼 Interview Prep</h2>
        <div className="card-grid">
          <div className="dash-card" onClick={() => startQuiz("interview", "hr")}>
            <span>🧑‍💼</span>
            <h3>HR</h3>
            <p>Behavioral Questions</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("interview", "technical")}>
            <span>🧑‍💻</span>
            <h3>Technical</h3>
            <p>Core Technical</p>
          </div>

          <div className="dash-card" onClick={() => startQuiz("interview", "system")}>
            <span>🏗️</span>
            <h3>System Design</h3>
            <p>Architecture</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Dashboard;