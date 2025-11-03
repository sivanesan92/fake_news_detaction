import React, { useState, useEffect, useRef } from "react";
import { FaPaperPlane, FaUser, FaRobot } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 Hi there! I’m your AI News Assistant. Ask me anything about fake news detection or analysis." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Replace with your backend API
      const res = await axios.post("http://localhost:5000/chatbot", { message: input });
      const botReply = res.data.reply || "Hmm 🤔... I couldn’t process that right now.";
      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Unable to connect to the chatbot server." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
          background: linear-gradient(135deg, #e0f7fa, #e3f2fd, #ede7f6);
          background-size: 400% 400%;
          animation: gradientMove 15s ease infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .chatbot-wrapper {
          height: 100vh;
          width: 100vw;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .chatbot-container {
          width: 90%;
          max-width: 800px;
          height: 85vh;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* Header */
        .chat-header {
          background: linear-gradient(90deg, #4f46e5, #3b82f6);
          color: white;
          padding: 18px 25px;
          font-size: 1.3rem;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chat-header button {
          background: white;
          color: #4f46e5;
          border: none;
          padding: 8px 14px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .chat-header button:hover {
          background: #f1f5f9;
        }

        /* Chat area */
        .chat-area {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 14px;
          background: url("https://www.transparenttextures.com/patterns/cubes.png");
        }

        .message {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          max-width: 80%;
          animation: fadeIn 0.3s ease;
        }

        .bot-message {
          align-self: flex-start;
          background: #f0f4ff;
          color: #1e3a8a;
          border-radius: 16px 16px 16px 0;
          padding: 12px 16px;
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.1);
        }

        .user-message {
          align-self: flex-end;
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          color: white;
          border-radius: 16px 16px 0 16px;
          padding: 12px 16px;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }

        .bot-icon {
          color: #4f46e5;
          font-size: 1.2rem;
        }

        .user-icon {
          color: #6366f1;
          font-size: 1.2rem;
        }

        /* Input Area */
        .chat-input-area {
          padding: 15px 20px;
          background: rgba(255, 255, 255, 0.9);
          display: flex;
          gap: 12px;
          border-top: 1px solid #e2e8f0;
        }

        .chat-input {
          flex: 1;
          padding: 12px 18px;
          border-radius: 25px;
          border: 1px solid #cbd5e1;
          outline: none;
          font-size: 1rem;
          background: white;
          transition: all 0.3s ease;
        }

        .chat-input:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 6px rgba(79, 70, 229, 0.3);
        }

        .send-btn {
          background: linear-gradient(135deg, #6366f1, #3b82f6);
          color: white;
          border: none;
          border-radius: 50%;
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 1.2rem;
          transition: all 0.3s ease;
        }

        .send-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 12px rgba(59, 130, 246, 0.4);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="chatbot-wrapper">
        <div className="chatbot-container">
          <div className="chat-header">
            <span>💬 Fake News AI Chatbot</span>
            <button onClick={() => navigate("/dashboard")}>← Dashboard</button>
          </div>

          <div className="chat-area">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.sender === "bot" ? "bot-message" : "user-message"}`}
              >
                {msg.sender === "bot" ? <FaRobot className="bot-icon" /> : <FaUser className="user-icon" />}
                <span>{msg.text}</span>
              </div>
            ))}
            {isTyping && (
              <div className="bot-message">
                <FaRobot className="bot-icon" /> Typing...
              </div>
            )}
            <div ref={messagesEndRef}></div>
          </div>

          <div className="chat-input-area">
            <input
              className="chat-input"
              type="text"
              placeholder="Ask your question here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="send-btn" onClick={sendMessage}>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
