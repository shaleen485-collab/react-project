import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // Validation
    if (email === "" || password === "") {
      setError("All fields are required");
      return;
    }

    // Dummy authentication (for learning)
    if (email === "admin@gmail.com" && password === "123456") {
      setError("");
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } else {
      setError("Invalid email or password");
    }
  }

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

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

        <button type="submit">Login</button>

        <p className="note">
          Use <b>admin@gmail.com</b> / <b>123456</b>
        </p>
      </form>
    </div>
  );
}

export default Login;
