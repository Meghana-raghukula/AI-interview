import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const roles = [
    "frontend",
    "mern",
    "backend",
    "fullstack",
    "react",
    "node",
    "javascript",
    "python",
    "data-analyst",
    "ai-engineer"
  ];

  return (
    <div className="container">
      <div className="card">
        <h2>Select Role</h2>

        {roles.map(role => (
          <button key={role} onClick={() => navigate(`/interview/${role}`)}>
            {role}
          </button>
        ))}
      </div>
    </div>
  );
}