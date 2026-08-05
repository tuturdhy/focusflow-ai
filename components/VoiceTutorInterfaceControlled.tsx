"use client";

import { useEffect, useState, useRef } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface VoiceTutorInterfaceControlledProps {
  messages: Message[];
  onSendMessage: (message: string) => Promise<void>;
  isLoading: boolean;
  step: any;
  taskContext?: string;
}

export default function VoiceTutorInterfaceControlled({
  messages,
  onSendMessage,
  isLoading,
}: VoiceTutorInterfaceControlledProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [spokenIds, setSpokenIds] = useState<Set<string>>(new Set());
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Web Speech Recognition (user input)
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        let interimTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            setTranscript("");
            onSendMessage(transcript);
          } else {
            interimTranscript += transcript;
          }
        }
        setTranscript(interimTranscript);
      };

      recognitionRef.current = recognition;
    }
  }, [onSendMessage]);

  // Camera
  useEffect(() => {
    if (!cameraOn) return;
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        setCameraOn(false);
      }
    };
    initCamera();
    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, [cameraOn]);

  // 🎙️ PARLE LES RÉPONSES AVEC ELEVENLABS SEULEMENT (PAS DE FALLBACK!)
  useEffect(() => {
    const delayTimer = setTimeout(() => {
      if (messages.length === 0) return;

      const lastMessage = messages[messages.length - 1];
      const messageId = lastMessage.timestamp;

      if (lastMessage.role === "assistant" && !spokenIds.has(messageId)) {
        console.log("🎙️ SPEAKING with ElevenLabs ONLY:", lastMessage.content.substring(0, 50));
        speakWithElevenLabs(lastMessage.content);
        setSpokenIds(prev => new Set([...prev, messageId]));
      }
    }, 500);

    return () => clearTimeout(delayTimer);
  }, [messages, spokenIds]);

  const speakWithElevenLabs = async (text: string) => {
    setIsSpeaking(true);

    try {
      console.log("📡 Calling ElevenLabs TTS...");
      
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        console.error(`❌ ElevenLabs error ${response.status} - NO FALLBACK!`);
        setIsSpeaking(false);
        return;
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      console.log("✅ ElevenLabs audio received, playing...");

      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play();
        
        audioRef.current.onended = () => {
          console.log("✅ ElevenLabs speech finished");
          setIsSpeaking(false);
          URL.revokeObjectURL(audioUrl);
        };

        audioRef.current.onerror = () => {
          console.error("❌ Audio playback error");
          setIsSpeaking(false);
        };
      }
    } catch (err) {
      console.error("❌ ElevenLabs error:", err);
      setIsSpeaking(false);
    }
  };

  const startListening = () => {
    if (recognitionRef.current) recognitionRef.current.start();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", backgroundColor: "#FFFFFF", borderRadius: "0.5rem", border: "1px solid #E7EAF0", overflow: "hidden" }}>
      <audio ref={audioRef} style={{ display: "none" }} />

      <div style={{ padding: "1rem", borderBottom: "1px solid #E7EAF0", backgroundColor: "#F8FAFC" }}>
        <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: "600", color: "#172033" }}>🎤 Voice Chat (ElevenLabs)</h3>
        <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.75rem", color: "#667085" }}>Speak naturally</p>
      </div>

      {cameraOn && (
        <div style={{ position: "relative", width: "100%", height: "120px", backgroundColor: "#000", borderBottom: "1px solid #E7EAF0" }}>
          <video ref={videoRef} autoPlay style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}

      {isListening && (
        <div style={{ padding: "1rem", backgroundColor: "#E3F2FD", borderBottom: "1px solid #90CAF9", textAlign: "center" }}>
          <p style={{ margin: 0, color: "#1976D2", fontSize: "0.9rem", fontWeight: "600" }}>🎤 Listening...</p>
          {transcript && <p style={{ margin: "0.5rem 0 0 0", color: "#1565C0", fontSize: "0.85rem" }}>"{transcript}"</p>}
        </div>
      )}

      {isSpeaking && (
        <div style={{ padding: "1rem", backgroundColor: "#FFF3E0", borderBottom: "1px solid #FFB74D", textAlign: "center" }}>
          <p style={{ margin: 0, color: "#F57C00", fontSize: "0.9rem", fontWeight: "600" }}>🔊 ElevenLabs speaking...</p>
        </div>
      )}

      <div style={{ flex: 1, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
        {messages.length === 0 ? (
          <div style={{ color: "#5B5CE2", fontSize: "0.9rem", textAlign: "center", paddingTop: "2rem" }}>🎤 Say something!</div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{ maxWidth: "85%", padding: "0.75rem 1rem", borderRadius: "0.5rem", backgroundColor: msg.role === "user" ? "#5B5CE2" : "#F0E8FF", color: msg.role === "user" ? "white" : "#172033", fontSize: "0.9rem", lineHeight: "1.4" }}>
                {msg.content}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{ padding: "0.75rem 1rem", borderRadius: "0.5rem", backgroundColor: "#F0E8FF", color: "#667085", fontSize: "0.9rem" }}>⏳ AI thinking...</div>
          </div>
        )}
      </div>

      <div style={{ padding: "1rem", borderTop: "1px solid #E7EAF0", display: "flex", gap: "0.5rem", backgroundColor: "#FAFBFC" }}>
        <button onClick={startListening} disabled={isListening || isLoading} style={{ flex: 1, minWidth: "80px", padding: "0.75rem", backgroundColor: isListening ? "#4CAF50" : "#5B5CE2", color: "white", border: "none", borderRadius: "0.5rem", fontWeight: "600", cursor: isListening || isLoading ? "not-allowed" : "pointer", fontSize: "0.85rem", opacity: isListening || isLoading ? 0.7 : 1 }}>
          {isListening ? "🎤 Listening" : "🎤 Speak"}
        </button>
        <button onClick={() => setCameraOn(!cameraOn)} style={{ flex: 1, minWidth: "80px", padding: "0.75rem", backgroundColor: cameraOn ? "#FF9800" : "#9E9E9E", color: "white", border: "none", borderRadius: "0.5rem", fontWeight: "600", cursor: "pointer", fontSize: "0.85rem" }}>
          {cameraOn ? "📹 ON" : "📷 OFF"}
        </button>
      </div>
    </div>
  );
}