import React, { useState } from "react";
import { sendChatMessage } from "../services/ChatService";

function ChatComponent() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hello! I'm your Employee Assistant. Ask me anything about employees."
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSend(e) {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    sendChatMessage(input)
      .then((response) => {
        const aiMessage = {
          sender: "ai",
          text: response.data.reply
        };

        setMessages((prev) => [...prev, aiMessage]);
      })
      .catch(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: "⚠️ Sorry, something went wrong."
          }
        ]);
      })
      .finally(() => {
        setLoading(false);
      });

    setInput("");
  }

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "900px",
          height: "700px",
          borderRadius: "20px",
          overflow: "hidden"
        }}
      >
        {/* Header */}
        <div
          className="text-white p-3"
          style={{
            background:
              "linear-gradient(135deg, #4f46e5, #7c3aed)"
          }}
        >
          <h3 className="mb-0">🤖 Employee AI Assistant</h3>
          <small>Powered by Spring AI + React</small>
        </div>

        {/* Chat Area */}
        <div
          className="p-3"
          style={{
            flex: 1,
            overflowY: "auto",
            height: "550px",
            backgroundColor: "#f8f9fa"
          }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`d-flex mb-3 ${
                msg.sender === "user"
                  ? "justify-content-end"
                  : "justify-content-start"
              }`}
            >
              <div
                className={`p-3 shadow-sm ${
                  msg.sender === "user"
                    ? "bg-primary text-white"
                    : "bg-white"
                }`}
                style={{
                  maxWidth: "70%",
                  borderRadius: "18px"
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="d-flex justify-content-start">
              <div
                className="bg-white p-3 shadow-sm"
                style={{
                  borderRadius: "18px"
                }}
              >
                AI is typing...
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="p-3 border-top d-flex gap-2"
        >
          <input
            type="text"
            className="form-control"
            placeholder="Ask anything about employees..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              borderRadius: "30px",
              padding: "12px 20px"
            }}
          />

          <button
            type="submit"
            className="btn btn-primary px-4"
            disabled={loading}
            style={{
              borderRadius: "30px"
            }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatComponent;