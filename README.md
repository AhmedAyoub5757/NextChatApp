# 💬 Next.js Chat App

A simple real-time style chat application built with **Next.js 13+ App Router**.  
It includes **authentication (login/logout)**, a modern **UI with custom CSS only**, and a fully functional **messages API**.  

---

## 🚀 Features
- **Authentication**
  - Users can log in with a username.
  - Logout option in both navbar and chat screen.
- **Chat Room**
  - Send and view messages in a global chat.
  - Messages are stored in-memory via API routes.
  - Auto-refresh every few seconds.
- **Navigation**
  - Modern Navbar with Home and Chat links.
  - Footer included for a complete layout.
- **UI/UX**
  - Designed with **custom CSS (globals.css only)**.
  - Smooth transitions, hover effects, and animations.
  - Professional button & nav styling.

---

## 🛠 Tech Stack
- **Next.js 13+** (App Router)
- **React (Client Components)**
- **Custom CSS** (no Tailwind or frameworks)
- **API Routes** for messages (GET/POST)

---

## 📂 Project Structure

app/
├─ api/
│ └─ messages/
│ └─ route.js # API endpoint for messages
├─ components/
│ ├─ Navbar.js # Navbar with Home/Chat links + Logout
│ ├─ Footer.js # Footer for layout
│ ├─ Login.js # Login form
│ ├─ ChatBox.js # Chat room UI + message form
│ └─ Message.js # Single message component
├─ layout.js # Global layout with Navbar & Footer
├─ page.js # Home page
└─ chat/
└─ page.js # Chat page
public/
└─ favicon.ico
styles/
└─ globals.css # All custom styles


---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nextjs-chat-app.git
   cd nextjs-chat-app


npm install
# or
yarn install

npm run dev
# or
yarn dev

http://localhost:3000

📖 Usage

Go to Home page → Login with any username.

Navigate to the Chat page.

Send messages and view others.

Logout anytime using the navbar or chat screen.

🔮 Future Improvements

Persist messages with a database (e.g., MongoDB, PostgreSQL).

Real-time updates using WebSockets or Next.js server actions.

Add private chats & multiple rooms.

Improve authentication (OAuth, JWT, NextAuth).

📝 License

This project is open-source 
created by Ahmed Ayoub