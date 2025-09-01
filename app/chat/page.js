"use client";
import { useEffect, useState } from "react";
import ChatBox from "../components/ChatBox";
import LoginForm from "../components/LoginForm";

export default function ChatPage() {
  const [username, setUsername] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("chatUser");
    if (savedUser) setUsername(savedUser);
  }, []);

  function handleLogin(name) {
    setUsername(name);
  }

  function handleLogout() {
    localStorage.removeItem("chatUser");
    setUsername(null);
  }

  return (
    <section className="chat-page">
      {!username ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <ChatBox username={username} onLogout={handleLogout} />
      )}
    </section>
  );
}
