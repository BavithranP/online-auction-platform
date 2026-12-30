
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter admin email and password!");
      return;
    }

    navigate("/admin-dashboard");
  };

  return (
    <div>
      <h2>Online Auction Platform</h2>

      <h3>Admin Login</h3>

      <form onSubmit={handleSubmit}>
        <p>
          <label>Admin Email</label>
          <br />
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </p>

        <p>
          <label>Password</label>
          <br />
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </p>

        <button type="submit">Admin Login</button>
      </form>

      <p>
        Are you a User? <Link to="/login">User Login</Link>
      </p>
    </div>
  );
}
