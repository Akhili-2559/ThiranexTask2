import { useState } from "react";
import "./../index.css";

function Register({ setPage }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {

    if (!name || !email || !password) {

      alert("Please fill all fields ❌");
      return;

    }

    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem(
      "taskflow-user",
      JSON.stringify(user)
    );

    alert("Registration Success 🎉");

    setPage("login");
  };

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1 className="auth-logo">
          TaskFlow 🚀
        </h1>

        <h2>
          Create Account ✨
        </h2>

        <p className="auth-subtitle">
          Start managing your tasks beautifully
        </p>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <button onClick={handleRegister}>
          Register
        </button>

        <p className="switch-text">
          Already have an account?

          <span onClick={() => setPage("login")}>
            Login
          </span>
        </p>

      </div>

    </div>
  );
}

export default Register;