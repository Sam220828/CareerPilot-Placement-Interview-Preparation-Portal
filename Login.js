import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = () => {
    if (username && password) {
      setSuccess(true);

      // show animation for 1.5 sec then go to dashboard
      setTimeout(() => {
        onLogin();
      }, 1500);
    } else {
      alert("Enter username and password");
    }
  };

  return (
    <div className="login-page">

      {/* SUCCESS ANIMATION */}
      {success && (
        <div className="success-overlay">
          <div className="checkmark">✔</div>
          <p>Login Successful</p>
        </div>
      )}

      {/* LOGIN CARD */}
      <div className="login-card">

        <h2>🚀 CareerPilot</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

      </div>

    </div>
  );
}

export default Login;