import { useState } from "react";

function AdminSubjects() {
  const [subjects, setSubjects] = useState(JSON.parse(localStorage.getItem("subjects")) || []);
  const [name, setName] = useState("");

  const addSubject = () => {
    if (!name) return;
    const updated = [...subjects, { id: Date.now(), name }];
    setSubjects(updated);
    localStorage.setItem("subjects", JSON.stringify(updated));
    setName("");
  };

  return (
    <div className="container">
      <h2>📚 Manage Subjects</h2>

      <input placeholder="Subject name" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={addSubject}>Add Subject</button>

      <ul>
        {subjects.map(s => <li key={s.id}>{s.name}</li>)}
      </ul>
    </div>
  );
}

export default AdminSubjects;
