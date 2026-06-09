# 💬 FAQ Assistant — AI-Powered Chatbot

An AI-powered FAQ assistant built with React, Node.js, Express, MongoDB, and Claude AI. Ask any question and get instant intelligent answers — with full conversation history and search.

---

## 🧱 Tech Stack

| Layer      | Technology                     |
|------------|-------------------------------|
| Frontend   | React.js                       |
| Backend    | Node.js + Express.js           |
| Database   | MongoDB + Mongoose             |
| AI Model   | Claude (Anthropic SDK)         |
| Styling    | Pure CSS (dark/light mode)     |
| Container  | Docker + Docker Compose        |

---

## ✨ Features

- 🤖 **AI-powered answers** via Claude API
- 💾 **Conversation history** saved to MongoDB
- 🔍 **Search** past conversations
- 🌙 **Dark / Light mode** toggle
- ⌨️ **Typing indicator** while AI responds
- 💡 **Suggestion chips** on empty state
- 📱 **Responsive** — works on mobile
- 🐳 **Docker** setup for easy deployment

---

## 🚀 Getting Started (Local Setup)

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Anthropic API Key → [console.anthropic.com](https://console.anthropic.com)

---

### 1. Clone the repo

```bash
git clone https://github.com/your-username/faq-assistant.git
cd faq-assistant
```

---

### 2. Setup Backend

```bash
cd backend
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY and MONGODB_URI
npm install
npm run dev
```

Backend runs on: `http://localhost:5000`

---

### 3. Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

> The frontend proxies API calls to `localhost:5000` automatically.

---

## 🐳 Docker Setup (Bonus)

```bash
# From project root
cp backend/.env.example backend/.env
# Add your ANTHROPIC_API_KEY in backend/.env

docker-compose up --build
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- MongoDB: `localhost:27017`

---

## 📡 API Endpoints

### `POST /api/chat`
Ask a question and get an AI answer. Saves to DB.

**Request Body:**
```json
{ "question": "What is machine learning?" }
```

**Response:**
```json
{
  "id": "...",
  "question": "What is machine learning?",
  "answer": "Machine learning is...",
  "timestamp": "2025-01-01T10:00:00.000Z"
}
```

---

### `GET /api/conversations`
Fetch previous conversations.

**Query params:**
- `search` — filter by keyword
- `page` — pagination (default: 1)
- `limit` — results per page (default: 20)

---

### `DELETE /api/conversations/:id`
Delete a specific conversation.

---

## 📁 Project Structure

```
faq-assistant/
├── backend/
│   ├── controllers/
│   │   └── chatController.js   # Business logic
│   ├── models/
│   │   └── Conversation.js     # MongoDB schema
│   ├── routes/
│   │   └── chat.js             # Express routes
│   ├── server.js               # Entry point
│   ├── .env.example
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.js              # Main React component
│   │   └── App.css             # All styles
│   ├── public/
│   │   └── index.html
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🔑 Environment Variables

**backend/.env**

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/faq_assistant
ANTHROPIC_API_KEY=your_key_here
```

---

## 📝 Notes

- The AI system prompt is configured as a helpful FAQ assistant.
- MongoDB text indexes are used for efficient conversation search.
- The frontend uses React's `proxy` field for local dev API calls.
