// app/components/Navbar.js
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar({ onLogout }) {
  const [username, setUsername] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("chatUser");
    if (savedUser) setUsername(savedUser);
  }, []);

  return (
    <nav className="navbar">
      <h1 className="logo">💬 Next.js Chat App</h1>
      <div className="nav-links">
        <Link href="/" className="nav-link">Home</Link>
        <Link href="/chat" className="nav-link">Chat</Link>
        {username && (
          <button onClick={onLogout} className="logout-btn">
            Logout ({username})
          </button>
        )}
      </div>
    </nav>
  );
}
