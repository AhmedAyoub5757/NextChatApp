// app/components/ChatBox.js
"use client";
import { useEffect, useState } from "react";
import Message from "./Message";

export default function ChatBox({ username, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  async function fetchMessages() {
    const res = await fetch("/api/messages");
    const data = await res.json();
    setMessages(data);
  }

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: username, text })
    });
    setText("");
    fetchMessages();
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>Chat Room</h2>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>

      <div className="chat-messages">
        {messages.length > 0 ? (
          messages.map((m) => <Message key={m.id} {...m} />)
        ) : (
          <p className="empty-msg">No messages yet...</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="chat-form">
        <input
          type="text"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
