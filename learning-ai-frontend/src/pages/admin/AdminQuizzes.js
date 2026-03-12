import { useState } from "react";

function AdminQuizzes() {
  const [quizzes, setQuizzes] = useState(JSON.parse(localStorage.getItem("quizzes")) || []);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const addQuiz = () => {
    if (!question || !answer) return;
    const updated = [...quizzes, { id: Date.now(), question, answer }];
    setQuizzes(updated);
    localStorage.setItem("quizzes", JSON.stringify(updated));
    setQuestion("");
    setAnswer("");
  };

  return (
    <div className="container">
      <h2>📝 Manage Quizzes</h2>

      <input placeholder="Question" value={question} onChange={e => setQuestion(e.target.value)} />
      <input placeholder="Correct Answer" value={answer} onChange={e => setAnswer(e.target.value)} />
      <button onClick={addQuiz}>Add Quiz</button>

      <ul>
        {quizzes.map(q => <li key={q.id}>{q.question}</li>)}
      </ul>
    </div>
  );
}

export default AdminQuizzes;
