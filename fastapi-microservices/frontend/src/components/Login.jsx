import React, { useState } from "react";
import axios from "axios";
import AuthForm from "./AuthForm";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:8000/token",
        new URLSearchParams({ username, password }),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      onLogin(response.data.access_token);
    } catch (error) {
      alert("Login failed");
    }
  };

  return (
    <AuthForm
      handleSubmit={handleSubmit}
      username={username}
      setUsername={setUsername}
      password={password}
      setPassword={setPassword}
      title="Login"
    />
  );
}

export default Login;
