"use client";

import { useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface ChatInterfaceControlledProps {
  messages: Message[];
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  input: string;
  onInputChange: (value: string) => void;
  step: any;
}

export default function ChatInterfaceControlled({
  messages,
  onSendMessage,
  isLoading,
  input,
  onInputChange,
  step
}: ChatInterfaceControlledProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    await onSendMessage(input.trim());
    onInputChange("");
  };

  return (
    <div style={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      backgroundColor: "white",
      borderRadius: "0.5rem",
      border: "1px solid #E7EAF0",
      overflow: "hidden"
    }}>
      {/* Header */}
      <div style={{
        padding: "1rem",
        borderBottom: "1px solid #E7EAF0",
        backgroundColor: "#F8FAFC"
      }}>
        <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: "600", color: "#172033" }}>
          💬 Text Chat
        </h3>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem"
      }}>
        {messages.length === 0 ? (
          <div style={{ color: "#5B5CE2", fontSize: "0.9rem", textAlign: "center", paddingTop: "2rem" }}>
            💬 Start chatting!
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start"
            }}>
              <div style={{
                maxWidth: "85%",
                padding: "0.75rem 1rem",
                borderRadius: "0.5rem",
                backgroundColor: msg.role === "user" ? "#5B5CE2" : "#F0E8FF",
                color: msg.role === "user" ? "white" : "#172033",
                fontSize: "0.9rem",
                lineHeight: "1.4"
              }}>
                {msg.content}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{
              padding: "0.75rem 1rem",
              borderRadius: "0.5rem",
              backgroundColor: "#F0E8FF",
              color: "#667085",
              fontSize: "0.9rem"
            }}>
              ⏳ Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "1rem",
        borderTop: "1px solid #E7EAF0",
        display: "flex",
        gap: "0.5rem",
        backgroundColor: "#FAFBFC"
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask..."
          disabled={isLoading}
          style={{
            flex: 1,
            padding: "0.75rem",
            border: "1px solid #E7EAF0",
            borderRadius: "0.5rem",
            fontSize: "0.9rem",
            fontFamily: "inherit",
            outline: "none",
            opacity: isLoading ? 0.6 : 1,
            cursor: isLoading ? "not-allowed" : "text"
          }}
        />
        <button
          onClick={handleSend}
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
            fontSize: "0.9rem"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}