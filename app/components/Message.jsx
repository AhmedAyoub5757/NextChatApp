// app/components/Message.js
export default function Message({ user, text, createdAt }) {
  return (
    <div className="message">
      <span className="msg-user">{user}:</span>
      <span className="msg-text">{text}</span>
      <span className="msg-time">{new Date(createdAt).toLocaleTimeString()}</span>
    </div>
  );
}
