"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import SmartNavbar from "@/components/layout/SmartNavbar";
import ModeSelector from "@/components/ModeSelector";
import VoiceTutorInterfaceControlled from "@/components/VoiceTutorInterfaceControlled";
import Link from "next/link";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export default function FocusPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const taskId = params.id as string;
  const stepIdx = parseInt(searchParams.get("step") || "0");

  // Main state
  const [task, setTask] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showStuckModal, setShowStuckModal] = useState(false);
  const [isAdapting, setIsAdapting] = useState(false);
  const [adaptedStep, setAdaptedStep] = useState<any>(null);
  const [adaptationMessage, setAdaptationMessage] = useState("");
  const [showTutoring, setShowTutoring] = useState(true);

  // Mode state
  const [mode, setMode] = useState<"chat" | "voice">("chat");

  // Chat state - GLOBAL (same across all steps)
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load task and step
  useEffect(() => {
    const taskData = localStorage.getItem(`task_${taskId}`);
    if (!taskData) {
      router.push("/dashboard");
      return;
    }
    const t = JSON.parse(taskData);
    setTask(t);
    if (t.breakdown?.steps[stepIdx]) {
      setCurrentStep(t.breakdown.steps[stepIdx]);
      setTimeLeft(t.breakdown.steps[stepIdx].duration * 60);
      setElapsedTime(0);
      setAdaptedStep(null);
    }
  }, [taskId, stepIdx, router]);

  // Load GLOBAL chat (once, for entire task)
  useEffect(() => {
    if (!taskId) return;
    const saved = localStorage.getItem(`chat_${taskId}`);
    if (saved) {
      try {
        setChatMessages(JSON.parse(saved));
        console.log("✅ Loaded global chat");
      } catch (err) {
        console.error("Error loading chat:", err);
      }
    }
  }, [taskId]);

  // Save GLOBAL chat whenever it changes
  useEffect(() => {
    if (chatMessages.length > 0 && taskId) {
      localStorage.setItem(`chat_${taskId}`, JSON.stringify(chatMessages));
    }
  }, [chatMessages, taskId]);

  // Timer
  useEffect(() => {
    if (!isRunning || !timeLeft) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      setElapsedTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Auto scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAdaptStep = async (reason: string) => {
    setIsAdapting(true);
    try {
      const response = await fetch("/api/adapt-step", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: currentStep, issue: reason }),
      });

      if (!response.ok) throw new Error(`Adaptation failed`);

      const adapted = await response.json();
      setAdaptedStep(adapted);
      setAdaptationMessage(adapted.uiMessage || "Step adapted!");
      setTimeLeft(adapted.duration * 60);
      setShowStuckModal(false);
      setIsRunning(true);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsAdapting(false);
    }
  };

  const handleSendChatMessage = async (userInputText?: string) => {
    const inputText = userInputText || chatInput.trim();
    if (!inputText || chatLoading) return;

    const userMsg: Message = {
      role: "user",
      content: inputText,
      timestamp: new Date().toISOString(),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const displayStep = adaptedStep || currentStep;
      
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: inputText,
          step: {
            id: displayStep.id,
            title: displayStep.title,
            description: displayStep.description,
            duration: displayStep.duration,
            difficulty: displayStep.difficulty
          },
          taskContext: task?.originalTask,
          chatHistory: chatMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok) throw new Error("API error");

      const data = await response.json();
      const aiMsg: Message = {
        role: "assistant",
        content: data.answer,
        timestamp: data.timestamp || new Date().toISOString(),
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsg: Message = {
        role: "assistant",
        content: "Sorry, I had trouble responding. Please try again.",
        timestamp: new Date().toISOString(),
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setChatLoading(false);
    }
  };

  if (!task || !currentStep) {
    return (
      <main style={{ backgroundColor: "#F8FAFC", minHeight: "100vh" }}>
        <SmartNavbar />
        <div style={{ textAlign: "center", padding: "4rem" }}>Loading...</div>
      </main>
    );
  }

  const totalSteps = task.breakdown.steps.length;
  const isLastStep = stepIdx === totalSteps - 1;
  const displayStep = adaptedStep || currentStep;

  return (
    <main style={{ backgroundColor: "#F8FAFC", minHeight: "100vh" }}>
      <SmartNavbar />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "2rem" }}>
        {/* Progress bar */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <Link href={`/task/${taskId}`} style={{ color: "#5B5CE2", textDecoration: "none" }}>
              ← Back
            </Link>
            <span style={{ color: "#667085", fontSize: "0.9rem" }}>
              Step {stepIdx + 1} of {totalSteps}
            </span>
          </div>
          <div style={{ backgroundColor: "#E7EAF0", height: "4px", borderRadius: "2px" }}>
            <div 
              style={{
                backgroundColor: "#5B5CE2",
                height: "100%",
                width: `${((stepIdx + 1) / totalSteps) * 100}%`,
                borderRadius: "2px",
                transition: "width 300ms ease"
              }}
            />
          </div>
        </div>

        {/* Mode Selector - ALWAYS VISIBLE */}
        <ModeSelector currentMode={mode} onModeChange={setMode} />

        {/* Main layout: content + tutoring */}
        <div style={{ display: "grid", gridTemplateColumns: showTutoring ? "1fr 350px" : "1fr", gap: "2rem" }}>
          
          {/* LEFT: Main content */}
          <div>
            {adaptedStep && (
              <div style={{
                backgroundColor: "#E8F5E9",
                border: "1px solid #81C784",
                padding: "1rem",
                borderRadius: "0.5rem",
                marginBottom: "2rem",
                color: "#2E7D32"
              }}>
                <p style={{ fontSize: "0.95rem", fontWeight: "600", margin: 0 }}>
                  ✨ {adaptationMessage}
                </p>
              </div>
            )}

            <div style={{ backgroundColor: "white", padding: "2rem", borderRadius: "0.5rem", border: "1px solid #E7EAF0" }}>
              <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "1rem", color: "#172033" }}>
                {displayStep.title}
              </h1>
              
              <p style={{ fontSize: "1.1rem", color: "#667085", marginBottom: "2rem" }}>
                {displayStep.description}
              </p>

              <div style={{
                backgroundColor: "#F0E8FF",
                padding: "2rem",
                borderRadius: "0.5rem",
                textAlign: "center",
                marginBottom: "2rem"
              }}>
                <p style={{ fontSize: "0.9rem", color: "#667085", marginBottom: "1rem" }}>Time Remaining</p>
                <p style={{ fontSize: "3rem", fontWeight: "700", color: "#5B5CE2" }}>
                  {formatTime(timeLeft)}
                </p>
                <p style={{ fontSize: "0.85rem", color: "#999", marginTop: "0.5rem" }}>
                  Elapsed: {formatTime(elapsedTime)}
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  style={{
                    backgroundColor: isRunning ? "#E76F78" : "#5B5CE2",
                    color: "white",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    border: "none",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "1rem"
                  }}
                >
                  {isRunning ? "⏸ Pause" : "▶ Start"}
                </button>

                <button
                  onClick={() => setShowStuckModal(true)}
                  disabled={isAdapting}
                  style={{
                    backgroundColor: "white",
                    color: "#E76F78",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    border: "2px solid #E76F78",
                    fontWeight: "600",
                    cursor: isAdapting ? "not-allowed" : "pointer",
                    fontSize: "1rem",
                    opacity: isAdapting ? 0.6 : 1
                  }}
                >
                  {isAdapting ? "⏳ Adapting..." : "🆘 I'm Stuck"}
                </button>
              </div>

              <button
                onClick={() => {
                  if (isLastStep) {
                    router.push("/dashboard");
                  } else {
                    router.push(`/focus/${taskId}?step=${stepIdx + 1}`);
                  }
                }}
                style={{
                  width: "100%",
                  backgroundColor: "#35B779",
                  color: "white",
                  padding: "1rem",
                  borderRadius: "0.5rem",
                  border: "none",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "1rem"
                }}
              >
                {isLastStep ? "🎉 Finish Task" : "✓ Done with this step"}
              </button>
            </div>
          </div>

          {/* RIGHT: Tutoring (Chat or Voice) */}
          {showTutoring && (
            <div style={{ height: "600px" }}>
              {mode === "chat" ? (
                // CHAT MODE
                <div style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "white",
                  borderRadius: "0.5rem",
                  border: "1px solid #E7EAF0",
                  overflow: "hidden"
                }}>
                  {/* Chat header */}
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
                    {chatMessages.length === 0 ? (
                      <div style={{ color: "#5B5CE2", fontSize: "0.9rem", textAlign: "center", paddingTop: "2rem" }}>
                        💬 Start chatting!
                      </div>
                    ) : (
                      chatMessages.map((msg, idx) => (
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
                    {chatLoading && (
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
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendChatMessage();
                        }
                      }}
                      placeholder="Ask..."
                      disabled={chatLoading}
                      style={{
                        flex: 1,
                        padding: "0.75rem",
                        border: "1px solid #E7EAF0",
                        borderRadius: "0.5rem",
                        fontSize: "0.9rem",
                        fontFamily: "inherit",
                        outline: "none",
                        opacity: chatLoading ? 0.6 : 1,
                        cursor: chatLoading ? "not-allowed" : "text"
                      }}
                    />
                    <button
                      onClick={() => handleSendChatMessage()}
                      disabled={!chatInput.trim() || chatLoading}
                      style={{
                        padding: "0.75rem 1.5rem",
                        backgroundColor: "#5B5CE2",
                        color: "white",
                        border: "none",
                        borderRadius: "0.5rem",
                        fontWeight: "600",
                        cursor: !chatInput.trim() || chatLoading ? "not-allowed" : "pointer",
                        opacity: !chatInput.trim() || chatLoading ? 0.6 : 1,
                        fontSize: "0.9rem"
                      }}
                    >
                      Send
                    </button>
                  </div>
                </div>
              ) : (
                // VOICE MODE
                <VoiceTutorInterfaceControlled  
                  messages={chatMessages}
                  onSendMessage={handleSendChatMessage}
                  isLoading={chatLoading}
                  step={displayStep}
                  taskContext={task?.originalTask}
                />
              )}
            </div>
          )}
        </div>

        {/* Tutoring toggle */}
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <button
            onClick={() => setShowTutoring(!showTutoring)}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#F0E8FF",
              color: "#5B5CE2",
              border: "1px solid #5B5CE2",
              borderRadius: "0.5rem",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "0.9rem"
            }}
          >
            {showTutoring ? "💬 Hide Tutoring" : "💬 Show Tutoring"}
          </button>
        </div>
      </div>

      {/* Stuck Modal */}
      {showStuckModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "2rem",
            borderRadius: "0.5rem",
            maxWidth: "500px",
            width: "100%"
          }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem" }}>
              What's getting in your way?
            </h2>
            
            <div style={{ display: "grid", gap: "1rem", marginBottom: "1rem" }}>
              {[
                { emoji: "📏", text: "This feels too big" },
                { emoji: "🤔", text: "I don't understand" },
                { emoji: "😴", text: "I can't focus" },
                { emoji: "😰", text: "I'm overwhelmed" },
                { emoji: "❓", text: "I don't know what to do next" }
              ].map((reason) => (
                <button
                  key={reason.text}
                  onClick={() => handleAdaptStep(reason.text)}
                  disabled={isAdapting}
                  style={{
                    padding: "1rem",
                    border: "1px solid #E7EAF0",
                    borderRadius: "0.5rem",
                    backgroundColor: "white",
                    cursor: isAdapting ? "not-allowed" : "pointer",
                    textAlign: "left",
                    fontSize: "1rem",
                    opacity: isAdapting ? 0.6 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!isAdapting) {
                      e.currentTarget.style.borderColor = "#5B5CE2";
                      e.currentTarget.style.backgroundColor = "#F0E8FF";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E7EAF0";
                    e.currentTarget.style.backgroundColor = "white";
                  }}
                >
                  <span style={{ fontSize: "1.2rem", marginRight: "0.5rem" }}>{reason.emoji}</span>
                  {reason.text}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowStuckModal(false)}
              disabled={isAdapting}
              style={{
                width: "100%",
                backgroundColor: "#E7EAF0",
                color: "#172033",
                padding: "0.75rem",
                borderRadius: "0.5rem",
                border: "none",
                cursor: isAdapting ? "not-allowed" : "pointer",
                fontWeight: "500",
                opacity: isAdapting ? 0.6 : 1
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}