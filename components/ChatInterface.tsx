"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface ChatInterfaceProps {
  step: any;
  taskContext?: string;
}

export default function ChatInterface({ step, taskContext }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi! I'm here to help you with "${step.title}". Feel free to ask me anything about this step - whether you need clarification, examples, or just want to talk through it!`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");

    // Add user message to chat
    const newUserMessage: Message = {
      role: "user",
      content: userMessage,
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      console.log("💬 Sending chat message:", userMessage);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userMessage,
          step: step,
          taskContext: taskContext,
          chatHistory: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Chat response received");

      const aiMessage: Message = {
        role: "assistant",
        content: data.answer,
        timestamp: data.timestamp,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("❌ Error sending message:", error);
      const errorMessage: Message = {
        role: "assistant",
        content: "Sorry, I had trouble responding. Please try again.",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        backgroundColor: "#FFFFFF",
        borderRadius: "0.5rem",
        border: "1px solid #E7EAF0",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "1rem",
          borderBottom: "1px solid #E7EAF0",
          backgroundColor: "#F8FAFC",
        }}
      >
        <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: "600", color: "#172033" }}>
          📚 Ask Your Tutor
        </h3>
        <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.85rem", color: "#667085" }}>
          About: {step.title}
        </p>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                maxWidth: "85%",
                padding: "0.75rem 1rem",
                borderRadius: "0.5rem",
                backgroundColor: msg.role === "user" ? "#5B5CE2" : "#F0E8FF",
                color: msg.role === "user" ? "white" : "#172033",
                fontSize: "0.95rem",
                lineHeight: "1.4",
                wordWrap: "break-word",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "0.5rem",
                backgroundColor: "#F0E8FF",
                color: "#667085",
              }}
            >
              <span style={{ animation: "pulse 1s infinite" }}>
                ⏳ Tutor is thinking...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div
        style={{
          padding: "1rem",
          borderTop: "1px solid #E7EAF0",
          display: "flex",
          gap: "0.5rem",
          backgroundColor: "#FAFBFC",
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask anything about this step..."
          disabled={isLoading}
          style={{
            flex: 1,
            padding: "0.75rem",
            border: "1px solid #E7EAF0",
            borderRadius: "0.5rem",
            fontSize: "0.95rem",
            fontFamily: "inherit",
            outline: "none",
            transition: "border-color 200ms",
            opacity: isLoading ? 0.6 : 1,
            cursor: isLoading ? "not-allowed" : "text",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "#5B5CE2";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "#E7EAF0";
          }}
        />
        <button
          onClick={handleSendMessage}
          disabled={!input.trim() || isLoading}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#5B5CE2",
            color: "white",
            border: "none",
            borderRadius: "0.5rem",
            fontWeight: "600",
            cursor: !input.trim() || isLoading ? "not-allowed" : "pointer",
            opacity: !input.trim() || isLoading ? 0.6 : 1,
            transition: "opacity 200ms",
            fontSize: "0.95rem",
          }}
        >
          {isLoading ? "..." : "Send"}
        </button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
