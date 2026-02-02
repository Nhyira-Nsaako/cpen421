import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      // Call backend login API
      const response = await api.post("/auth/login", {
        username: email,   // backend expects "username"
        password: password
      });

      // Save token (even demo token)
      localStorage.setItem("token", response.data.token);

      // Go to inventory page
      navigate("/inventory");
    } catch (err) {
      setError("Invalid login credentials");
    }
  };

  return (
    <div className="page-card">
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Email / Username"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
