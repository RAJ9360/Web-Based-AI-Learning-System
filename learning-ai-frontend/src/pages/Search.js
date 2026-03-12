import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const searchDB = [
  { type: "subject", name: "Java", topic: "java" },
  { type: "subject", name: "Python", topic: "python" },
  { type: "subject", name: "JavaScript", topic: "js" },
  { type: "subject", name: "DBMS", topic: "dbms" },
  { type: "subject", name: "Operating System", topic: "os" },
  { type: "subject", name: "Computer Networks", topic: "cn" },
  { type: "subject", name: "DSA", topic: "dsa" },

  { type: "aptitude", name: "Maths", topic: "aptitude" },
  { type: "aptitude", name: "Reasoning", topic: "aptitude" },
  { type: "aptitude", name: "Logical Ability", topic: "aptitude" },

  { type: "interview", name: "HR Interview", topic: "hr" },
  { type: "interview", name: "Technical Interview", topic: "technical" },
  { type: "interview", name: "System Design", topic: "system" },

  { type: "video", name: "Java Basics Tutorial", link: "https://www.youtube.com/results?search_query=java+basics+tutorial" },
  { type: "video", name: "Python Full Course", link: "https://www.youtube.com/results?search_query=python+full+course" },
  { type: "video", name: "DBMS Tutorial", link: "https://www.youtube.com/results?search_query=dbms+tutorial" },
  { type: "video", name: "Aptitude Maths Tricks", link: "https://www.youtube.com/results?search_query=aptitude+maths+tricks" },
  { type: "video", name: "Interview Preparation", link: "https://www.youtube.com/results?search_query=interview+preparation" }
];

function Search() {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("q") || "";
  const [results, setResults] = useState([]);

  useEffect(() => {
    const q = query.toLowerCase();
    const filtered = searchDB.filter(item =>
      item.name.toLowerCase().includes(q)
    );
    setResults(filtered);
  }, [query]);

  const goToQuiz = (topic) => {
    navigate("/quiz", { state: { topic } });
  };

  return (
    <div className="container">
      <h2>🔍 Search Results</h2>
      <p>Results for: <b>{query}</b></p>

      {results.length === 0 && <p>No results found</p>}

      <div className="search-results">
        {results.map((item, i) => (
          <div key={i} className="search-card">
            <h4>{item.name}</h4>
            <p>Type: {item.type}</p>

            {item.type === "video" ? (
              <a href={item.link} target="_blank" rel="noreferrer">
                🎥 Watch Video
              </a>
            ) : (
              <button onClick={() => goToQuiz(item.topic)}>
                📝 Start Quiz
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;
