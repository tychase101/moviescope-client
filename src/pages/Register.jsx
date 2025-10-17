import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "../styles/Auth.css";

function Register() {
  const navigate = useNavigate();
  const { message, setMessage, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Clear previous auth messages when component loads
  useEffect(() => {
    setMessage("");
  }, [setMessage]);

  // Handle form submission
  const handleRegister = () => {
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }
    register(email, password); // Call register function from context
  };

  return (
    <div className="container">
      <h1 className="title">Register an Account</h1>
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
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button className="auth-button" onClick={handleRegister}>
          Submit
        </button>
      </div>
      <p className="message">{message}</p>
      <button
        className="register-login-button"
        onClick={() => navigate("/loginout")}
      >
        LOG IN
      </button>
    </div>
  );
}

export default Register;
