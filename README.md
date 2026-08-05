# 🎯 FocusFlow AI - Adaptive Study Assistant

> **Your brain doesn't need more pressure.** FocusFlow turns overwhelming study tasks into small, manageable steps — then adapts the plan when you get stuck. Built for ADHD, autism, anxiety, and every different brain.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-Active%20Development-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [Architecture](#-architecture)
- [API Routes](#-api-routes)
- [Database Schema](#-database-schema)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Core Features
- **🤖 AI Task Breakdown** - Transform overwhelming tasks into 4-6 concrete, manageable steps in seconds using Groq LLM
- **🎯 Focus Mode** - Clean, distraction-free interface showing only the current step
- **🆘 I'm Stuck Adaptation** - Real-time plan adaptation when users encounter difficulties
- **💬 Text & Voice Chat** - Dual-mode tutoring with AI-powered responses (Groq API)
- **🎤 Voice Input/Output** - Web Speech API for user input + ElevenLabs TTS for natural-sounding responses
- **📊 Progress Tracking** - Visual progress indicators without performance pressure
- **♿ Accessibility First** - WCAG AA compliant, keyboard navigation, screen reader friendly

### Advanced Features
- **🔊 ElevenLabs Text-to-Speech** - Natural female voice (Rachel) for AI responses
- **📚 Global Chat Persistence** - Chat history persists across all task steps
- **⚡ Real-time Streaming** - Groq API integration for fast LLM responses
- **🎨 Responsive Design** - Mobile-first approach with Tailwind CSS
- **🌙 Dark Mode Ready** - Theme-agnostic component architecture

### Upcoming Features (Roadmap)
- 🎥 **Emotion Detection** - MediaPipe Face Detection to detect frustration, confusion, etc.
- 🧠 **Proactive Help** - AI responds to emotional cues with encouragement
- 📈 **Learning Analytics** - Track completion rates, average time per step, improvement trends
- 👥 **Social Features** - Share study plans with friends, collaborative planning
- 🔐 **Database Integration** - MongoDB for persistent user data and progress
- 📱 **Mobile App** - React Native version for iOS/Android

---

## 🛠 Tech Stack

### Frontend
- **Next.js 16.3** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Modern icon library
- **Web Speech API** - Browser-native speech recognition

### Backend
- **Next.js API Routes** - Serverless functions
- **Groq API** - Fast LLM inference (llama-3.3-70b-versatile)
- **ElevenLabs API** - Text-to-speech (Rachel voice)

### Development
- **Node.js 18+** - Runtime
- **npm/yarn** - Package management
- **Git** - Version control

---

## 📦 Installation

### Prerequisites
- Node.js 18.0.0 or higher
- npm or yarn package manager
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tuturdhy/focusflow-ai.git
cd focusflow-ai
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Groq API Key (get from https://console.groq.com)
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxx

# ElevenLabs API Key (get from https://elevenlabs.io/app/settings/api-keys)
ELEVENLABS_API_KEY=sk_xxxxxxxxxxxxxxx

# Optional: Database URL (for future MongoDB integration)
MONGODB_URI=your_mongodb_connection_string
```

### 4. Start Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 🚀 Getting Started

### First Time Setup

1. **Sign Up** - Create account at `/auth/register`
2. **Enter Your Task** - Go to Dashboard and describe what you want to learn
3. **Review Breakdown** - AI generates 4-6 steps with time estimates
4. **Start Focusing** - Click "Build My Plan" and start with Step 1
5. **Use Tutoring** - Toggle between 💬 Text Chat and 🎤 Voice Tutor for help
6. **Adapt as Needed** - Click "I'm Stuck" if you need plan adjustments

### Example Tasks

```
- "Prepare for my networking exam"
- "Learn calculus chapter 3"
- "Finish my programming assignment"
- "Study for TOEFL test"
- "Learn machine learning basics"
```

---

## 💡 Usage

### Text Chat Mode
1. Click **💬 Text Chat** in the tutoring panel
2. Type your question in the input field
3. Press Enter or click Send
4. AI responds with helpful explanations

### Voice Mode
1. Click **🎤 Voice Tutor** in the tutoring panel
2. Click **🎤 Speak** button
3. Speak your question naturally
4. Your speech is transcribed and sent to AI
5. AI responds in text + natural voice (ElevenLabs)

### Camera Mode
1. Click **📷 OFF** to turn camera on
2. Camera feed displays (for future emotion detection)
3. Click **📹 ON** to turn off

### Getting Unstuck
1. When stuck, click **🆘 I'm Stuck** button
2. Select why you're stuck:
   - 📏 This feels too big
   - 🤔 I don't understand
   - 😴 I can't focus
   - 😰 I'm overwhelmed
   - ❓ I don't know what to do next
3. AI adapts the plan in real-time
4. Timer resets with new step estimates

---

## 🏗 Architecture

### Directory Structure

```
focusflow-ai/
├── app/
│   ├── (app)/                    # Authenticated routes
│   │   ├── dashboard/page.tsx    # Main dashboard
│   │   ├── task/[id]/page.tsx    # Task planning view
│   │   └── focus/[id]/page.tsx   # Focus mode with tutoring
│   ├── api/                      # API routes
│   │   ├── breakdown/route.ts    # Task breakdown (Groq)
│   │   ├── adapt-step/route.ts   # Step adaptation logic
│   │   ├── chat/route.ts         # Chat tutoring (Groq)
│   │   └── tts/route.ts          # Text-to-speech (ElevenLabs)
│   ├── auth/                     # Authentication pages
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── layout.tsx
│   └── page.tsx                  # Landing page
├── components/
│   ├── layout/
│   │   └── SmartNavbar.tsx       # Navigation bar
│   ├── landing/
│   │   ├── Hero.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   └── FeaturesSection.tsx
│   ├── ModeSelector.tsx          # Chat/Voice toggle
│   ├── ChatInterfaceControlled.tsx
│   └── VoiceTutorInterfaceControlled.tsx
├── types/
│   └── index.ts                  # TypeScript definitions
├── .env.local                    # Environment variables
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

### Data Flow

```
User Input
   ↓
Dashboard (task entry)
   ↓
/api/breakdown (Groq LLM)
   ↓
Task Planning Page
   ↓
Focus Mode
   ├─ Chat: /api/chat (Groq LLM)
   ├─ Voice: Web Speech API → /api/chat → /api/tts (ElevenLabs)
   └─ Stuck: /api/adapt-step (Groq LLM)
   ↓
localStorage (chat_${taskId})
```

---

## 🔌 API Routes

### `/api/breakdown` (POST)
Generates task breakdown into manageable steps.

**Request:**
```json
{
  "task": "Prepare for my networking exam"
}
```

**Response:**
```json
{
  "steps": [
    {
      "id": "step_1",
      "title": "Review IP addressing basics",
      "description": "...",
      "duration": 10,
      "difficulty": "medium"
    }
  ],
  "totalTime": 60,
  "encouragement": "You've got this!"
}
```

### `/api/chat` (POST)
Provides tutoring responses for user questions.

**Request:**
```json
{
  "question": "What is a subnet mask?",
  "step": {
    "id": "step_1",
    "title": "Review IP addressing",
    "description": "..."
  },
  "chatHistory": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

**Response:**
```json
{
  "answer": "A subnet mask is...",
  "timestamp": "2026-08-05T10:30:00Z"
}
```

### `/api/adapt-step` (POST)
Adapts current step based on user difficulty.

**Request:**
```json
{
  "step": { "id": "step_1", "title": "...", "description": "..." },
  "issue": "I don't understand"
}
```

**Response:**
```json
{
  "title": "Review IP addressing basics (Simplified)",
  "description": "...",
  "duration": 15,
  "difficulty": "easy",
  "uiMessage": "✨ Step simplified!"
}
```

### `/api/tts` (POST)
Generates speech from text using ElevenLabs.

**Request:**
```json
{
  "text": "A subnet mask is a network address that..."
}
```

**Response:**
```
audio/mpeg (binary audio buffer)
```

---

## 📊 Database Schema (Future)

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Tasks Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  originalTask: String,
  breakdown: Object,
  createdAt: Date,
  completedAt: Date,
  status: "in-progress" | "completed"
}
```

### ChatHistory Collection
```javascript
{
  _id: ObjectId,
  taskId: ObjectId,
  messages: [
    {
      role: "user" | "assistant",
      content: String,
      timestamp: Date
    }
  ]
}
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub** (already done!)

2. **Connect to Vercel:**
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Set Environment Variables in Vercel:**
   - Go to Project Settings → Environment Variables
   - Add:
     ```
     GROQ_API_KEY=gsk_xxxxxxxxxxxxxxx
     ELEVENLABS_API_KEY=sk_xxxxxxxxxxxxxxx
     ```

4. **Deploy:**
   ```bash
   vercel --prod
   ```

### Deploy to Other Platforms

- **Netlify**: Similar to Vercel, connect GitHub repo
- **AWS Amplify**: Support Next.js apps natively
- **Railway.app**: Easy environment variable setup
- **Heroku**: Use Procfile for Next.js deployment

---

## 🗺 Roadmap

### Phase 1: MVP ✅ COMPLETE
- ✅ AI task breakdown (Groq)
- ✅ Focus mode with timer
- ✅ Text chat tutoring
- ✅ Voice input/output
- ✅ Stuck adaptation
- ✅ Responsive design

### Phase 2: Emotion Detection (In Progress)
- 🎥 MediaPipe Face Detection integration
- 😊 Emotion classification (frustration, confusion, boredom, etc.)
- 🤖 Proactive AI responses based on emotions
- 📹 Camera permission handling

### Phase 3: Learning Analytics
- 📈 Completion rates & trends
- ⏱ Average time per step
- 🎯 Goal tracking
- 💾 Progress visualization

### Phase 4: Social & Collaboration
- 👥 Share study plans with friends
- 💬 Group study mode
- 🏆 Leaderboards (optional)
- 📱 Collaborative planning

### Phase 5: Data Persistence
- 💾 MongoDB integration
- 🔐 Cloud authentication (Auth0/Firebase)
- ☁️ Cloud storage for user data
- 📊 Analytics dashboard

### Phase 6: Mobile App
- 📱 React Native version
- 🍎 iOS app
- 🤖 Android app
- 📲 Push notifications

---

## 🤝 Contributing

Contributions are welcome! Here's how to help:

### Steps
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m "feat: add your feature"`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

### Code Standards
- Use TypeScript for type safety
- Follow ESLint configuration
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes locally

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Groq** - Ultra-fast LLM inference
- **ElevenLabs** - Natural text-to-speech
- **Next.js Team** - Amazing React framework
- **Tailwind Labs** - Utility-first CSS
- **Lucide** - Beautiful icon system

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/tuturdhy/focusflow-ai/issues)
- **Discussions**: [GitHub Discussions](https://github.com/tuturdhy/focusflow-ai/discussions)
- **Email**: tuturdhy@gmail.com

---

## 🌟 Show Your Support

If you find FocusFlow helpful, please:
- ⭐ Star this repository
- 🔗 Share it with friends
- 💬 Provide feedback
- 🐛 Report bugs

---

**Made with 💜 for different brains.**

> "The tool adapts to the student. Not the other way around."
