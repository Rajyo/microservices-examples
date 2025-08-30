import React, { useState } from "react";
import axios from "axios";
import AuthForm from "./AuthForm";

function Register({ onSwitch }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/register", {
        username,
        password,
      });
      alert("Registered successfully");
      onSwitch();
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <AuthForm
      handleSubmit={handleSubmit}
      username={username}
      setUsername={setUsername}
      password={password}
      setPassword={setPassword}
      title="Register"
    />
  );
}

export default Register;
