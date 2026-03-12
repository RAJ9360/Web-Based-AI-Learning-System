import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ If already logged in, redirect
  useEffect(() => {
    const status = localStorage.getItem("isLoggedIn");
    if (status === "true") {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // ===== Admin Login =====
      if (email === "admin@ai.com" && password === "admin123") {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("isAdmin", "true");
        localStorage.setItem("userEmail", email);

        setIsLoggedIn(true);
        navigate("/admin");
        return;
      }

      // ===== Normal User Login via Backend =====
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("isAdmin", "false");
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("userEmail", email);

        setIsLoggedIn(true);
        navigate("/dashboard");
      } else {
        setError(data.message || "Invalid credentials");
      }

    } catch (error) {
      console.error("Login Error:", error);
      setError("Server error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="container">
        <h2>Welcome Back 👋</h2>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="auth-link">
          Don’t have an account?{" "}
          <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;