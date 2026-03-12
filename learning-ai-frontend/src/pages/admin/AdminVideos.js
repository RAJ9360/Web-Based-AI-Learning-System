import { useState } from "react";

function AdminVideos() {
  const [videos, setVideos] = useState(JSON.parse(localStorage.getItem("videos")) || []);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const addVideo = () => {
    if (!title || !url) return;
    const updated = [...videos, { id: Date.now(), title, url }];
    setVideos(updated);
    localStorage.setItem("videos", JSON.stringify(updated));
    setTitle("");
    setUrl("");
  };

  return (
    <div className="container">
      <h2>🎥 Manage Videos</h2>

      <input placeholder="Video Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Embed URL (YouTube embed link)" value={url} onChange={e => setUrl(e.target.value)} />
      <button onClick={addVideo}>Add Video</button>

      <ul>
        {videos.map(v => <li key={v.id}>{v.title}</li>)}
      </ul>
    </div>
  );
}

export default AdminVideos;
