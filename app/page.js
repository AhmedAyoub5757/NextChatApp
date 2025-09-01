// app/page.js
export default function HomePage() {
  return (
    <section className="home">
      <div className="home-content">
        <h1>Welcome to 💬 Chat App</h1>
        <p>Connect, share, and chat in real-time with a modern design.</p>
        <a href="/chat" className="btn-primary">Go to Chat</a>
      </div>
    </section>
  );
}
