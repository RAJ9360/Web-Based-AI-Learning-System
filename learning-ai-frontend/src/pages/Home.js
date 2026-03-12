import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Home.css";
import heroBg from "./ai-bg.png"; // ✅ Background image added

function Home({ isLoggedIn }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [loginStatus, setLoginStatus] = useState(false);

  // ✅ Sync with parent login state
  useEffect(() => {
    setLoginStatus(isLoggedIn);
  }, [isLoggedIn]);

  const handleSearch = (e) => {
    if (e.key === "Enter" && query.trim() !== "") {
      navigate(`/search?q=${query}`);
    }
  };

  return (
    <div className="home-container">

      {/* 🔵 HERO SECTION */}
      <header
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(rgba(79,70,229,0.6), rgba(99,102,241,0.6)), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        <div className="hero-content">

          <h1>
            Master Interviews with <span>AI-Powered Practice</span>
          </h1>

          <p>
            Practice Coding, Aptitude, and Communication skills
            with dynamically generated AI questions.
          </p>

          <div className="hero-buttons">
            {!loginStatus ? (
              <>
                <button
                  className="primary"
                  onClick={() => navigate("/register")}
                >
                  Get Started 🚀
                </button>

                <button
                  className="secondary"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
              </>
            ) : (
              <>
                <button
                  className="primary"
                  onClick={() => navigate("/dashboard")}
                >
                  Go to Dashboard
                </button>

                <button
                  className="secondary"
                  onClick={() => navigate("/quiz")}
                >
                  Start Quiz
                </button>
              </>
            )}
          </div>

          <input
            type="text"
            className="search-box"
            placeholder="Search subjects, quizzes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch}
          />

        </div>
      </header>

      {/* 🔵 FEATURES SECTION */}
      <section className="features-section">
        <h2>Why Choose AI Learning?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>🤖 Dynamic AI Questions</h3>
            <p>
              Every quiz is generated in real-time.
              No repeated or static questions.
            </p>
          </div>

          <div className="feature-card">
            <h3>💻 Coding & Theory Modes</h3>
            <p>
              Practice interview-style coding questions
              and conceptual MCQs.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Level-Based Learning</h3>
            <p>
              Choose Beginner, Intermediate
              or Advanced based on your skill.
            </p>
          </div>

          <div className="feature-card">
            <h3>⚡ Fast & Smart</h3>
            <p>
              Optimized AI generation with structured
              validation and accuracy.
            </p>
          </div>
        </div>
      </section>

      {/* 🔵 HOW IT WORKS */}
      <section className="how-section">
        <h2>How It Works</h2>

        <div className="how-steps">
          <div className="step-card">
            <h4>1️⃣ Choose Subject</h4>
            <p>Select Java, Python, Aptitude or any topic.</p>
          </div>

          <div className="step-card">
            <h4>2️⃣ Select Type & Level</h4>
            <p>Pick Coding/Theory and difficulty level.</p>
          </div>

          <div className="step-card">
            <h4>3️⃣ Practice & Improve</h4>
            <p>AI generates questions instantly for you.</p>
          </div>
        </div>
      </section>

      {/* 🔵 FINAL CTA */}
      <section className="cta-section">
        <h2>Start Your Smart Preparation Today</h2>

        <button
          className="primary big-btn"
          onClick={() =>
            navigate(loginStatus ? "/dashboard" : "/register")
          }
        >
          Start Learning Now
        </button>
      </section>

      {/* 🔵 FOOTER */}
      <footer className="footer">
        <p>© 2026 AI Learning Platform | Built for Interview Success</p>
      </footer>

    </div>
  );
}

export default Home;