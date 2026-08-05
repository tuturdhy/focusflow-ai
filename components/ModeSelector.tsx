"use client";

interface ModeSelectorProps {
  currentMode: "chat" | "voice";
  onModeChange: (mode: "chat" | "voice") => void;
}

export default function ModeSelector({ currentMode, onModeChange }: ModeSelectorProps) {
  return (
    <div style={{
      display: "flex",
      gap: "1rem",
      marginBottom: "2rem",
      padding: "1rem",
      backgroundColor: "#F0E8FF",
      borderRadius: "0.5rem",
      border: "1px solid #D8CCFF"
    }}>
      <button
        onClick={() => onModeChange("chat")}
        style={{
          flex: 1,
          padding: "1rem",
          backgroundColor: currentMode === "chat" ? "#5B5CE2" : "white",
          color: currentMode === "chat" ? "white" : "#5B5CE2",
          border: `2px solid #5B5CE2`,
          borderRadius: "0.5rem",
          fontWeight: "600",
          cursor: "pointer",
          fontSize: "1rem",
          transition: "all 200ms ease"
        }}
      >
        💬 Text Chat
      </button>

      <button
        onClick={() => onModeChange("voice")}
        style={{
          flex: 1,
          padding: "1rem",
          backgroundColor: currentMode === "voice" ? "#5B5CE2" : "white",
          color: currentMode === "voice" ? "white" : "#5B5CE2",
          border: `2px solid #5B5CE2`,
          borderRadius: "0.5rem",
          fontWeight: "600",
          cursor: "pointer",
          fontSize: "1rem",
          transition: "all 200ms ease"
        }}
      >
        🎤 Voice Tutor
      </button>
    </div>
  );
}