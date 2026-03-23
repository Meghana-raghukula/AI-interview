import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    await API.post("/users/signup", { email, password });
    alert("Account created!");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Signup</h2>

        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

        <button onClick={handleSignup}>Signup</button>
      </div>
    </div>
  );
}