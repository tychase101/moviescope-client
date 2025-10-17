import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "../styles/Auth.css";

function Loginout() {
  const navigate = useNavigate();
  // Access auth state and functions from context
  const { message, setMessage, userEmail, login, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Clear any previous auth message on load
  useEffect(() => {
    setMessage("");
  }, [setMessage]);

  // If user is already logged in, show logout interface
  if (userEmail) {
    return (
      <div className="container">
        <h1 className="title">You are logged in.</h1>
        <button className="auth-button" onClick={logout}>
          Logout
        </button>
        <p className="message">{message}</p>
      </div>
    );
  }

  // If not logged in, show login form
  return (
    <div className="container">
      <h1 className="title">User Login</h1>
      <div className="box">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="auth-button" onClick={() => login(email, password)}>
          Login
        </button>
      </div>
      <p className="message">{message}</p>
      <button
        className="register-login-button"
        onClick={() => navigate("/register")}
      >
        REGISTER WITH EMAIL
      </button>
    </div>
  );
}

export default Loginout;
