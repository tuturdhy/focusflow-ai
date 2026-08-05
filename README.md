# FocusFlow AI

**Don't make the student adapt to the tool. Make the tool adapt to the student.**

An adaptive AI-powered study assistant designed for neurodivergent and all learners. FocusFlow transforms overwhelming academic tasks into manageable steps and adapts in real-time when you get stuck.

---

## 🎯 The Problem

Students often know WHAT they need to do, but struggle with:

- **Starting tasks** — "I have a huge project and I don't know where to begin"
- **Feeling overwhelmed** — Large assignments feel impossible
- **Staying focused** — Distractions compound the problem
- **Getting unstuck** — Traditional tools don't adapt when you struggle
- **Finding support** — Tutors aren't available 24/7
- **Communication barriers** — Not everyone learns the same way (text, voice, etc.)

---

## 💡 The Solution

FocusFlow AI provides:

### 1. **AI Task Breakdown**
Transforms large tasks into 4-6 concrete, actionable steps using Groq LLM.

### 2. **Focus Mode**
Clean, distraction-free interface showing only the current step.

### 3. **I'm Stuck Adaptation**
When you get stuck, FocusFlow adapts the plan in real-time.

### 4. **Conversational AI Tutor**
Chat-based assistant that understands your task context and provides personalized explanations.

### 5. **Multimodal Communication**
- 💬 **Text Chat** — Ask questions, get detailed explanations
- 🎤 **Voice Mode** — Speak naturally, listen to responses in natural voice (ElevenLabs)
- 🔄 **Real-time Switching** — Change between text and voice anytime

### 6. **Emotion-Aware Learning** (Camera - Future)
Optional camera detects your emotional state and proactively adapts:
- 😤 Frustrated? → Simplifies the explanation
- 😕 Confused? → Provides examples and breaks it down further
- 😴 Bored? → Increases engagement, changes approach
- 😰 Overwhelmed? → Takes a pause, reduces cognitive load

### 7. **Persistent Learning Context**
Your chat history follows you across all steps—the AI remembers what you've already learned.

### 8. **Personalized Experience**
Learns your preferences and adjusts accordingly.

---

## ✨ Key Features

### **The Signature Feature: "I'm Stuck"**

When you click "I'm Stuck," you choose why:
- "This feels too big" → Plan makes steps smaller
- "I don't understand" → Simplifies explanation with examples
- "I can't focus" → Shortens session duration
- "I'm overwhelmed" → Removes distractions, shows one action
- "I don't know what to do next" → Provides specific, concrete next step

---

### **Conversational AI Tutor**
- 🤖 Understands task context (what you're learning)
- 💭 Retains conversation history (persistent across all steps)
- 🎯 Adapts explanations to your level
- 📚 Provides step-by-step guidance
- 🔄 Adjusts approach based on what doesn't work

### **Dual-Mode Tutoring (Text + Voice)**

**Text Mode:**
- Type your question
- Get detailed, written explanations
- Read at your own pace

**Voice Mode:**
- 🎤 Click and speak your question naturally
- Web Speech API transcribes your voice
- AI responds in text + natural voice (ElevenLabs)
- 🔊 Listen while reading—perfect for multitasking

**Why Dual-Mode?**
- Some students prefer reading
- Some prefer listening
- Some want both simultaneously
- You can switch anytime

### **Emotion Detection (Future - Phase 2)**
Optional camera provides:
- 📷 Real-time emotion recognition
- 😊 Detects: frustration, confusion, stress, boredom, engagement
- 🤖 Proactive responses before you ask
- 💡 Automatic adaptations based on emotional state

**Example:**
```
Camera detects: 😤 Frustration
AI: "I see you're struggling. Want me to simplify this step?"
→ Step automatically adjusts
```

### **Clean, Focused Interface**
- ✨ Minimalist design
- 🎯 Only current step visible
- ♿ WCAG AA accessible
- 📱 Mobile responsive
- ⏱️ Built-in timer
- 📊 Visual progress tracking

---

## 🏗 How It Works

### **1. Describe Your Task**
```
"I need to prepare for my networking exam"
```

### **2. AI Breaks It Down**
Groq LLM analyzes and creates:
- Step 1: Review IP addressing (10 min)
- Step 2: Practice subnetting (10 min)
- Step 3: Take practice quiz (15 min)
- **Total: 35 minutes**

### **3. Focus on One Step**
Distraction-free interface with:
- Clear objective
- Time estimate
- Progress indicator
- Optional tutoring

### **4. Get Help Anytime**

**Option A - Text Chat:**
```
You: "What's a subnet mask?"
AI: "A subnet mask is... [detailed explanation]"
```

**Option B - Voice Mode:**
```
You: 🎤 "What's a subnet mask?"
AI: Responds in text + natural voice 🔊
```

**Option C - I'm Stuck:**
```
You: Click "I'm Stuck" → Select reason
AI: Adapts step, resets timer, provides encouragement
```

### **5. Continue Learning**
Chat history persists—AI remembers what you've covered, building on previous explanations.

---

## 🛠 Technology Stack

### **Frontend**
- **Next.js 16.3** — Modern React framework
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Responsive design
- **Lucide Icons** — Clean icon library
- **Web Speech API** — Native browser speech recognition

### **Backend & AI**
- **Groq API** — Ultra-fast LLM (llama-3.3-70b-versatile)
  - Task breakdown
  - Conversational tutoring
  - Real-time adaptation
- **ElevenLabs API** — Natural text-to-speech
  - Female voice (Rachel)
  - Model: eleven_flash_v2_5
  - Auto-fallback support

### **Storage**
- **localStorage** — Persistent chat across steps
- **MongoDB** (Future) — User data & progress

---

## 📊 User Experience Flow

```
Task Input
    ↓
Groq Breakdown
    ↓
View Plan (4-6 steps)
    ↓
Focus Mode (Step 1)
    ├─ Chat Mode
    │  ├─ Text Chat (Groq)
    │  └─ Voice Mode (Web Speech + ElevenLabs)
    ├─ I'm Stuck
    │  ├─ Select reason
    │  └─ Adapt step (Groq)
    └─ Camera (Future)
       ├─ Emotion detection
       └─ Proactive response
    ↓
Next Step / Complete
```

---

## 🎯 Use Cases

### **Scenario 1: Overwhelming Project**
```
Student: "I have to write a 20-page research paper"
FocusFlow:
✓ Breaks into: Research → Outline → Draft → Edit
✓ Gives realistic time estimates
✓ Student focuses on ONE section at a time
✓ AI provides writing help via chat
```

### **Scenario 2: Flexible Learning**
```
Student speaks: 🎤 "Explain photosynthesis"
FocusFlow:
✓ Transcribes voice
✓ Groq generates explanation
✓ ElevenLabs reads it aloud
✓ Student listens + reads simultaneously
```

### **Scenario 3: Getting Unstuck**
```
Student: Clicks "I'm Stuck" → Selects "I don't understand"
FocusFlow:
✓ Simplifies the step
✓ Adds examples
✓ Resets time estimate
✓ Asks for clarification via chat
```

### **Scenario 4: Proactive Support (Future)**
```
Camera detects: 😰 Stress/Overwhelm
AI: "I notice you might be feeling overwhelmed. 
     Want to take a 5-minute break or simplify this step?"
```

---

## 🚀 Installation

### **Prerequisites**
- Node.js 18+
- npm or yarn

### **Setup**
```bash
# Clone repository
git clone https://github.com/tuturdhy/focusflow-ai.git
cd focusflow-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Add API keys to .env.local
GROQ_API_KEY=gsk_...
ELEVENLABS_API_KEY=sk_...

# Start development server
npm run dev
```

Open http://localhost:3000

---

## 🗺 Roadmap

### **Phase 1: Core MVP ✅ Complete**
- ✅ AI task breakdown (Groq)
- ✅ Focus mode with timer
- ✅ Text chat tutoring
- ✅ Voice input/output (Web Speech + ElevenLabs)
- ✅ I'm Stuck adaptation
- ✅ Persistent chat history
- ✅ Responsive design

### **Phase 2: Emotion Detection 🚀 In Progress**
- 🎥 Camera integration
- 😊 Emotion detection (MediaPipe)
- 🤖 Proactive responses
- 💡 Emotion-triggered adaptations

### **Phase 3: Learning Analytics**
- 📈 Progress tracking
- ⏱️ Time metrics
- 🎯 Custom goals
- 📊 Dashboard

### **Phase 4: Data & Auth**
- 💾 MongoDB integration
- 🔐 User authentication
- ☁️ Cloud sync
- 📈 Analytics

### **Phase 5: Mobile**
- 📱 React Native
- 🍎 iOS app
- 🤖 Android app
- 📲 Push notifications

---

## 📄 License

MIT License — Free to use and modify.

---

## 🤝 Contributing

Contributions welcome!

```bash
git checkout -b feature/your-feature
git commit -m "feat: add your feature"
git push origin feature/your-feature
```

---

## 💬 Support

- 📧 Email: tuturdhy@gmail.com
- 🐛 Issues: [GitHub Issues](https://github.com/tuturdhy/focusflow-ai/issues)
- 💭 Discussions: [GitHub Discussions](https://github.com/tuturdhy/focusflow-ai/discussions)

---

## 🌟 Acknowledgments

- **Groq** — Ultra-fast LLM inference
- **ElevenLabs** — Natural text-to-speech
- **Next.js** — Amazing React framework
- **Tailwind CSS** — Utility-first styling
- **Web Speech API** — Browser-native voice

---

## ⭐ Support This Project

If FocusFlow helps you, please:
- ⭐ Star this repository
- 🔗 Share with friends and classmates
- 💬 Give feedback
- 🐛 Report issues

---

> **"Don't make the student adapt to the tool. Make the tool adapt to the student."**
>
> FocusFlow AI — Designed for neurodivergent and all learners.
