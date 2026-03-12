import { useState } from "react";

const videoData = {
  "Programming": [
    { title: "Java Full Course", url: "https://www.youtube.com/embed/eIrMbAQSU34" },
    { title: "Python Full Course", url: "https://www.youtube.com/embed/_uQrJ0TkZlc" },
    { title: "JavaScript Full Course", url: "https://www.youtube.com/embed/jS4aFq5-91M" }
  ],
  "Computer Science": [
    { title: "DBMS Complete Course", url: "https://www.youtube.com/embed/T7AxM7qVg8M" },
    { title: "Operating System", url: "https://www.youtube.com/embed/26QPDBe-NB8" },
    { title: "Computer Networks", url: "https://www.youtube.com/embed/IPvYjXCsTg8" }
  ],
  "DSA": [
    { title: "Data Structures Full Course", url: "https://www.youtube.com/embed/BBpAmxU_NQo" },
    { title: "Algorithms Full Course", url: "https://www.youtube.com/embed/8hly31xKli0" }
  ],
  "Aptitude": [
    { title: "Aptitude Maths Tricks", url: "https://www.youtube.com/embed/p9E0z3nF9D0" },
    { title: "Logical Reasoning", url: "https://www.youtube.com/embed/9J0nFh3B3Z8" }
  ],
  "Interview Prep": [
    { title: "HR Interview तैयारी", url: "https://www.youtube.com/embed/fp7Yxj3Z0F8" },
    { title: "Technical Interview Questions", url: "https://www.youtube.com/embed/1JzH2hL1N5I" },
    { title: "System Design Basics", url: "https://www.youtube.com/embed/lD6zq6Q2Z5w" }
  ]
};

function VideoLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("Programming");

  return (
    <div className="container">
      <h2>🎥 Learning Video Library</h2>
      <p className="sub-text">Learn skills with curated professional content</p>

      {/* Categories */}
      <div className="video-categories">
        {Object.keys(videoData).map((cat, i) => (
          <button
            key={i}
            className={selectedCategory === cat ? "active-cat" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Videos */}
      <div className="video-grid">
        {videoData[selectedCategory].map((vid, i) => (
          <div className="video-card" key={i}>
            <iframe
              src={vid.url}
              title={vid.title}
              frameBorder="0"
              allowFullScreen
            ></iframe>
            <h4>{vid.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VideoLibrary;
