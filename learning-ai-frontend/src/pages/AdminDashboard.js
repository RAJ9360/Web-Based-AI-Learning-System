import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>🛠 Admin Panel</h2>

      <div className="dashboard-grid">
        <div className="dash-card" onClick={() => navigate("/admin/subjects")}>📚 Manage Subjects</div>
        <div className="dash-card" onClick={() => navigate("/admin/quizzes")}>📝 Manage Quizzes</div>
        <div className="dash-card" onClick={() => navigate("/admin/videos")}>🎥 Manage Videos</div>
      </div>
    </div>
  );
}

export default AdminDashboard;
