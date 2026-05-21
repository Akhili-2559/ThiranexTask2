import axios from "axios";
import { useState } from "react";
import "./../index.css";

function Login({ setPage, setUser }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

  try {

    const res = await axios.post(
      "https://taskflow-backend-s39w.onrender.com/api/auth/login",
      {
        email,
        password,
      }
    );

    setUser(res.data.user);

    localStorage.setItem(
      "taskflow-user",
      JSON.stringify(res.data.user)
    );

    alert("Login Success 🚀");

  } catch (error) {

    alert("Invalid Credentials ❌");

  }
};
  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1 className="auth-logo">
          TaskFlow 🚀
        </h1>

        <h2>
          Welcome Back 👋
        </h2>

        <p className="auth-subtitle">
          Login to continue your productivity journey
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p className="switch-text">
          Don’t have an account?

          <span onClick={() => setPage("register")}>
            Register
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;