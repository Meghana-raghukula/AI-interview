import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await API.post("/users/login", { email, password });
    localStorage.setItem("userId", res.data.user._id);
    navigate("/dashboard");
  };

  return (
  <div className="container">
    <div className="card">
      <h2>🚀 AI Interview Simulator</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p
        style={{ marginTop: "10px", cursor: "pointer" }}
        onClick={() => navigate("/signup")}
      >
        New user? Signup
      </p>
    </div>
  </div>
);
}