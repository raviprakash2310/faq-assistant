import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (showHistory) fetchHistory();
  }, [showHistory, searchQuery]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(
        `/api/conversations?search=${encodeURIComponent(searchQuery)}&limit=30`
      );
      setHistory(res.data.conversations);
    } catch {
      setHistory([]);
    }
  };

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setError("");
    const userMsg = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("/api/chat", { question: trimmed });
      const aiMsg = {
        role: "ai",
        text: res.data.answer,
        timestamp: res.data.timestamp,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errMsg =
        err.response?.data?.error || "Something went wrong. Please try again.";
      setError(errMsg);
      setMessages((prev) => prev.slice(0, -1)); // remove the user message on error
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const loadFromHistory = (item) => {
    setMessages((prev) => [
      ...prev,
      { role: "user", text: item.question },
      { role: "ai", text: item.answer, timestamp: item.timestamp },
    ]);
    setShowHistory(false);
  };

  const formatTime = (ts) => {
    if (!ts) return "";
    return new Date(ts).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${showHistory ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>History</h2>
          <button className="close-btn" onClick={() => setShowHistory(false)}>
            ✕
          </button>
        </div>
        <div className="search-wrap">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="history-list">
          {history.length === 0 ? (
            <p className="empty-msg">No conversations found.</p>
          ) : (
            history.map((item) => (
              <div
                key={item._id}
                className="history-item"
                onClick={() => loadFromHistory(item)}
              >
                <p className="history-q">{item.question}</p>
                <span className="history-time">
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="main">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <div className="avatar">AI</div>
            <div>
              <h1 className="app-title">FAQ Assistant</h1>
              <span className="status">● Online</span>
            </div>
          </div>
          <div className="header-right">
            <button
              className="icon-btn"
              onClick={() => setShowHistory(true)}
              title="View History"
            >
              🕐
            </button>
            <button
              className="icon-btn"
              onClick={() => setDarkMode((d) => !d)}
              title="Toggle Theme"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="messages">
          {messages.length === 0 && (
            <div className="welcome">
              <div className="welcome-icon">💬</div>
              <h2>Ask me anything</h2>
              <p>I'll do my best to help you out.</p>
              <div className="suggestions">
                {[
                  "What is machine learning?",
                  "How does React work?",
                  "Explain REST APIs",
                ].map((s) => (
                  <button
                    key={s}
                    className="suggestion-chip"
                    onClick={() => {
                      setInput(s);
                      inputRef.current?.focus();
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`message-row ${msg.role}`}>
              {msg.role === "ai" && <div className="msg-avatar">AI</div>}
              <div className="bubble-wrap">
                <div className={`bubble ${msg.role}`}>
                  <p>{msg.text}</p>
                </div>
                {msg.timestamp && (
                  <span className="msg-time">{formatTime(msg.timestamp)}</span>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="message-row ai">
              <div className="msg-avatar">AI</div>
              <div className="bubble ai typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}

          {error && <div className="error-banner">{error}</div>}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="input-area">
          <textarea
            ref={inputRef}
            className="chat-input"
            rows={1}
            placeholder="Type your question here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className={`send-btn ${loading || !input.trim() ? "disabled" : ""}`}
            onClick={sendMessage}
            disabled={loading || !input.trim()}
          >
            ➤
          </button>
        </div>
      </div>

      {showHistory && (
        <div className="overlay" onClick={() => setShowHistory(false)} />
      )}
    </div>
  );
}

export default App;
