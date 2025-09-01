// app/components/LoginForm.js
"use client";
import { useState } from "react";

export default function LoginForm({ onLogin }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    localStorage.setItem("chatUser", name);
    onLogin(name);
  }

  return (
    <div className="login-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn-login">Login</button>
      </form>
    </div>
  );
}
