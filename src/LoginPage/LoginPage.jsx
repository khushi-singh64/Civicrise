import React, { useState } from "react";
import{Link}from "react-router-dom";
import "./LoginPage.css";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      setError("Please register first");
      return;
    }

    if (user.email === login.email && user.password === login.password) {
      alert("Login Successful!");
      navigate("/Homee");
    } else {
      setError("Wrong email or password");
    }
  };

  return (
    <div className="main">
      <form className="formBox" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit">Login</button>

        <p className="link" onClick={() => navigate("/")}>
          New user? Register
        </p>
      </form>
    </div>
  );
};

export default LoginPage;