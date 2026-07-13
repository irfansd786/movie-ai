import { useState, useRef, useEffect } from "react";
import { Bot, User, Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import "./ChatWindow.css";
import "./Messages.css";

function ChatWindow({ closeChat }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hi! I'm Movie AI.\n\nI can help you discover movies, explain plots, recommend films, compare actors, directors, genres and much more."
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const question = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: question
      }
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3001/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: question
          })
        }
      );

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "No response received."
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Unable to connect to the AI server."
        }
      ]);
    }

    setLoading(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="chat-window">

      {/* Header */}

      <div className="chat-header">

        <div className="chat-header-left">

          <div className="chat-logo">

            <Bot size={18} />

          </div>

          <div>

            <h3>Movie AI</h3>

            <span>Online</span>

          </div>

        </div>

        <button
          className="close-btn"
          onClick={closeChat}
        >
          <X size={18} />
        </button>

      </div>

      {/* Messages */}

      <div className="chat-messages">

        <AnimatePresence>

          {messages.map((msg, index) => (

            <motion.div
              key={index}
              className={`message ${msg.role}`}
              initial={{
                opacity: 0,
                y: 15
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
            >

              <div className="avatar">

                {msg.role === "assistant"
                  ? <Bot size={16} />
                  : <User size={16} />
                }

              </div>

              <div className="bubble">

                {msg.text}

              </div>

            </motion.div>

          ))}

        </AnimatePresence>

        {loading && (

          <div className="message assistant">

            <div className="avatar">

              <Bot size={16} />

            </div>

            <div className="bubble">

              Thinking...

            </div>

          </div>

        )}

        <div ref={bottomRef}></div>

      </div>

      {/* Input */}

      <div className="chat-input">

        <textarea
          rows="1"
          placeholder="Ask about movies..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
        >
          <Send size={18} />
        </button>

      </div>

    </div>
  );
}

export default ChatWindow;