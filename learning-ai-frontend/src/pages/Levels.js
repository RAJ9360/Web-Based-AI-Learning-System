import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Levels.css";

function Levels() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 Use lowercase values
  const programmingSubjects = ["java", "python", "javascript", "c++"];

  const [selectedType, setSelectedType] = useState(null);

  useEffect(() => {
    if (!location.state) {
      navigate("/dashboard");
    }
  }, [location, navigate]);

  if (!location.state) return null;

  const { topic } = location.state;

  // 🔥 Fix: lowercase + trim comparison
  const isProgramming = programmingSubjects.includes(
    topic?.toLowerCase().trim()
  );

  // Step 1 → Select Theory or Coding
  const handleTypeSelect = (type) => {
    setSelectedType(type);
  };

  // Step 2 → Select Difficulty
  const startQuiz = (level) => {
    navigate("/quiz", {
      state: {
        quizType: level,
        topic: topic,
        questionType: isProgramming ? selectedType : "theory"
      }
    });
  };

  return (
    <div className="levels-page">
      <h1>{topic.toUpperCase()} Learning Path</h1>

      {isProgramming ? (
        !selectedType ? (
          <>
            <p>Select Question Type</p>

            <div className="level-grid">
              <div
                className="level-card"
                onClick={() => handleTypeSelect("theory")}
              >
                <h2>Theory MCQ</h2>
                <p>Concept based questions</p>
              </div>

              <div
                className="level-card"
                onClick={() => handleTypeSelect("coding")}
              >
                <h2>Coding MCQ</h2>
                <p>Code output & logic questions</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <p>Select Difficulty Level</p>

            <div className="level-grid">
              <div
                className="level-card beginner"
                onClick={() => startQuiz("beginner")}
              >
                <h2>Beginner</h2>
                <p>Basics & fundamentals</p>
              </div>

              <div
                className="level-card intermediate"
                onClick={() => startQuiz("intermediate")}
              >
                <h2>Intermediate</h2>
                <p>Core concepts & logic</p>
              </div>

              <div
                className="level-card advanced"
                onClick={() => startQuiz("advanced")}
              >
                <h2>Advanced</h2>
                <p>Problem solving & mastery</p>
              </div>
            </div>

            <button
              style={{ marginTop: "30px" }}
              onClick={() => setSelectedType(null)}
            >
              ← Change Question Type
            </button>
          </>
        )
      ) : (
        <>
          <p>Select Difficulty Level</p>

          <div className="level-grid">
            <div
              className="level-card beginner"
              onClick={() => startQuiz("beginner")}
            >
              <h2>Beginner</h2>
              <p>Basics & fundamentals</p>
            </div>

            <div
              className="level-card intermediate"
              onClick={() => startQuiz("intermediate")}
            >
              <h2>Intermediate</h2>
              <p>Core concepts & logic</p>
            </div>

            <div
              className="level-card advanced"
              onClick={() => startQuiz("advanced")}
            >
              <h2>Advanced</h2>
              <p>Problem solving & mastery</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Levels;
