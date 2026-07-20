import React, { useState } from "react";
import "./Registration.css";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";

const Registration = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!data.email.endsWith("@gmail.com")) {
      return "Email must end with @gmail.com";
    }
    if (data.password.length < 6) {
      return "Password must be at least 6 characters";
    }
    if (data.password !== data.confirmPassword) {
      return "Passwords do not match";
    }
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));
    alert("Registered Successfully!");
    navigate("/LoginPage");
  };

  return (
    <div className="main">
      <form className="formBox" onSubmit={handleSubmit}>
        <h2>Registration</h2>

        {error && <p className="error">{error}</p>}

        <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} required />
        <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} required />
        
        <input type="email" name="email" placeholder="Email (@gmail.com)" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required />

        <button type="submit">Register</button>

        <p className="link" onClick={() => navigate("/loginPage")}>
          Already have account? Login
        </p>
      </form>
    </div>
  );
};

export default Registration;