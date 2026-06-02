import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Quiz.css";

function Quiz() {
  const location = useLocation();
  const navigate = useNavigate();

  const { quizType, topic, questionType } = location.state || {};

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // 🔥 NEW: store answers
  const [userAnswers, setUserAnswers] = useState([]);

  // 🔥🔥🔥 FIX: SET MODE WHEN QUIZ STARTS
  useEffect(() => {
    localStorage.setItem("chatMode", "quiz");
    localStorage.setItem("chatTopic", topic);
    console.log("QUIZ MODE SET");
  }, [topic]);

  /* ================= UPDATE PROGRESS ================= */
  const updateProgress = async (finalScore) => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        console.error("No userId found");
        return;
      }

      const res = await fetch(
        `http://localhost:5000/api/progress/${userId}`
      );

      const savedProgress = await res.json();

      const scorePercent = Math.round(
        (finalScore / questions.length) * 100
      );

      const updatedProgress = {
        level: savedProgress.level,
        xp: savedProgress.xp + scorePercent,
        next_level_xp: savedProgress.next_level_xp,
        streak: savedProgress.streak,
        completed: savedProgress.completed + 1,
        accuracy: scorePercent,
        speed: savedProgress.speed,
        consistency: savedProgress.consistency
      };

      await fetch(
        `http://localhost:5000/api/progress/${userId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedProgress),
        }
      );

      console.log("Progress Updated:", updatedProgress);

    } catch (error) {
      console.error("Failed to update progress:", error);
    }
  };

  /* ================= FETCH QUIZ ================= */
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        setErrorMessage("");

        const response = await fetch(
          "http://localhost:5000/api/quizzes/generate",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              level: quizType,
              topic: topic,
              type: questionType,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Server error");
        }

        const formattedQuestions = data.quizzes.map((q) => ({
          q: q.question,
          options: q.options,
          answer: q.correctAnswer,
        }));

        setQuestions(formattedQuestions);

      } catch (error) {
        console.error("Error fetching quiz:", error);
        setErrorMessage("Failed to load quiz. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (quizType && topic && questionType) {
      fetchQuiz();
    }
  }, [quizType, topic, questionType]);

  /* ================= HANDLE NEXT ================= */
  const handleNext = async () => {
    let newScore = score;

    // 🔥 STORE USER ANSWER
    const updatedAnswers = [...userAnswers];
    updatedAnswers[current] = selected;
    setUserAnswers(updatedAnswers);

    if (selected === questions[current].answer) {
      newScore = score + 1;
      setScore(newScore);
    }

    setSelected("");

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      await updateProgress(newScore);
      setShowResult(true);
    }
  };

  const progress =
    questions.length > 0
      ? ((current + 1) / questions.length) * 100
      : 0;

  /* ================= VALIDATIONS ================= */
  if (!quizType || !topic || !questionType) {
    return (
      <div className="quiz-page">
        <h2>No quiz selected</h2>
        <button onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="quiz-page">
        <h2>Generating AI Questions 🤖...</h2>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="quiz-page">
        <h2>{errorMessage}</h2>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-page">

      <div className="quiz-header">
        <h1>AI Quiz Engine 🤖</h1>
        <p>
          {topic.toUpperCase()} • {questionType.toUpperCase()} • {quizType.toUpperCase()}
        </p>
      </div>

      {questions.length > 0 && !showResult ? (
        <>
          <div className="progress-wrapper">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span>
              {current + 1} / {questions.length}
            </span>
          </div>

          <div className="quiz-card">
            <pre className="question-text">
              {questions[current]?.q}
            </pre>

            <div className="options-grid">
              {questions[current]?.options.map((opt, idx) => (
                <div
                  key={idx}
                  className={`option-card ${
                    selected === opt ? "selected" : ""
                  }`}
                  onClick={() => setSelected(opt)}
                >
                  {opt}
                </div>
              ))}
            </div>

            <button
              className="next-btn"
              disabled={!selected}
              onClick={handleNext}
            >
              {current + 1 === questions.length
                ? "Finish Quiz"
                : "Next Question"}
            </button>
          </div>
        </>
      ) : showResult ? (

        // 🔥 NEW: BUILD ANALYSIS DATA
        (() => {
          const wrongQuestions = [];
          const correctQuestions = [];

          questions.forEach((q, index) => {
            if (q.answer === userAnswers[index]) {
              correctQuestions.push(q.q);
            } else {
              wrongQuestions.push(q.q);
            }
          });

          return (
            <div className="result-card">
              <h2>Quiz Completed 🎉</h2>
              <p>Your Score</p>
              <div className="score-circle">
                {score} / {questions.length}
              </div>

              <div className="result-actions">
                <button onClick={() => navigate("/dashboard")}>
                  Back to Dashboard
                </button>

                <button
                  onClick={() =>
                    navigate("/recommendation", {
                      state: {
                        score,
                        total: questions.length,
                        topic,
                        level: quizType,
                        timeTaken: 60,
                        wrongQuestions,       // 🔥 ADDED
                        correctQuestions      // 🔥 ADDED
                      }
                    })
                  }
                >
                  AI Analysis
                </button>
              </div>
            </div>
          );
        })()

      ) : null}

    </div>
  );
}

export default Quiz;