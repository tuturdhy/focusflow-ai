# FocusFlow AI

**Don't make the student adapt to the tool. Make the tool adapt to the student.**

An adaptive AI-powered study assistant designed for neurodivergent and all learners. FocusFlow transforms overwhelming academic tasks into manageable steps and adapts in real-time when you get stuck.

## 🎯 The Problem

Students often know WHAT they need to do, but struggle with:
- **Starting tasks** — "I have a huge project and I don't know where to begin"
- **Feeling overwhelmed** — Large assignments feel impossible
- **Staying focused** — Distractions compound the problem
- **Getting unstuck** — Traditional tools don't adapt when you struggle

## 💡 The Solution

FocusFlow AI provides:

1. **AI Task Breakdown** — Transforms large tasks into 4-6 concrete, actionable steps
2. **Focus Mode** — Clean, distraction-free interface showing only the current step
3. **I'm Stuck Adaptation** — When you get stuck, FocusFlow adapts the plan in real-time
4. **Personalized Experience** — Learns your preferences and adjusts accordingly

### The Signature Feature: "I'm Stuck"

When you click "I'm Stuck," you choose why:
- "This feels too big" → Plan makes steps smaller
- "I don't understand" → Simplifies explanation with examples
- "I can't focus" → Shortens session duration
- "I'm overwhelmed" → Removes distractions, shows one action
- "I don't know what to do next" → Provides specific, concrete next step

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- Next.js 14+ (App Router)
- React 18+
- TypeScript
- Tailwind CSS
- Framer Motion (animations)

**Backend:**
- Next.js API Routes
- Server-side AI integration

**AI:**
- Google Gemini API (gemini-1.5-flash)
- Structured output with Zod validation
- Deterministic fallback planner

**Storage (MVP):**
- localStorage for user preferences and tasks
- Can be upgraded to MongoDB Atlas

**Authentication:**
- Custom auth with localStorage (demo)
- Upgradeable to NextAuth.js or proper auth service

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (check with `node --version`)
- npm or yarn
- Git
- Google Gemini API key ([get it here](https://aistudio.google.com/))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/focusflow-ai.git
cd focusflow-ai

# 2. Install dependencies
npm install

# 3. Create .env.local file
cp .env.example .env.local

# 4. Add your Gemini API key
# Edit .env.local and add:
# GEMINI_API_KEY=your_api_key_here
```

### Running Locally

```bash
# Development server
npm run dev

# Opens at http://localhost:3000
```

### Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📋 Project Structure

```
focusflow-ai/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   ├── globals.css              # Global styles
│   ├── auth/                    # Authentication pages
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   └── (app)/                   # Protected app routes
│       ├── dashboard/page.tsx
│       ├── onboarding/page.tsx
│       ├── task/[id]/page.tsx
│       ├── focus/[id]/page.tsx
│       └── completion/[id]/page.tsx
│
├── components/
│   ├── common/                  # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── LoadingSpinner.tsx
│   ├── layout/                  # Layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── auth/                    # Authentication components
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── AuthContext.tsx
│   └── landing/                 # Landing page sections
│       ├── Hero.tsx
│       ├── ProblemSection.tsx
│       ├── HowItWorksSection.tsx
│       ├── ImStuckSection.tsx
│       ├── FeaturesSection.tsx
│       └── AccessibilitySection.tsx
│
├── lib/
│   ├── ai/
│   │   ├── gemini.ts           # Gemini API integration
│   │   └── schemas.ts          # Zod validation schemas
│   └── utils/
│       └── cn.ts               # Utility functions
│
├── types/
│   └── index.ts                # TypeScript type definitions
│
├── public/                      # Static assets
│
└── [Config files]
    ├── tsconfig.json
    ├── next.config.ts
    ├── tailwind.config.ts
    ├── postcss.config.js
    └── .env.example
```

## 🎮 User Journey

### Landing Page
Users first see an elegant, modern landing page that explains:
- What FocusFlow does
- Why it's different from traditional tools
- The problem it solves
- Key features

### Registration
New users sign up with name, email, and password.

### Onboarding (3 steps)
1. **Focus Duration** — Choose preferred focus time (5, 10, 15, or 25 minutes)
2. **Support Style** — Select preferred support approach (gentle, direct, simple, detailed)
3. **Challenges** — Identify what usually makes tasks difficult

### Dashboard
- Welcome greeting
- Task input field
- Example tasks to click
- Quick tips

### Task Breakdown
- Shows original task and summary
- Displays AI-generated 4-6 step breakdown
- Shows estimated total time and step count
- Each step includes: title, description, time, difficulty, and optional tip

### Focus Mode (The Core Experience)
- Fullscreen, distraction-free interface
- Shows current step prominently
- Timer showing elapsed time vs. suggested time
- Optional tip displayed
- Two main buttons:
  - **Start/Pause** — Control the timer
  - **I'm Stuck** — Opens adaptation modal
  - **Done with this step** — Moves to next step

### I'm Stuck Modal
- Shows 5 common reasons for being stuck
- AI adapts the current step based on selection
- Displays new, adapted step
- Returns to Focus Mode with new plan

### Completion
- Success screen celebrating completion
- Motivational message
- Options to start another task or return to dashboard

## 🔑 Key Features

### 1. AI Task Breakdown
**File:** `lib/ai/gemini.ts` → `generateTaskBreakdown()`

- Analyzes academic task
- Creates 4-6 specific, actionable steps
- Respects user preferences
- Returns structured data (validated with Zod)

**Example:**
```
Input: "Prepare for my networking exam"
Output:
- Review IP addressing (10 min, easy)
- Practice 3 subnetting examples (10 min, medium)
- Review routing basics (10 min, medium)
- Take practice quiz (15 min, medium)
```

### 2. Focus Mode
**File:** `app/(app)/focus/[id]/page.tsx`

- Minimal, distraction-free interface
- Timer with elapsed/suggested time
- Single task displayed prominently
- Only 3 actionable buttons:
  - Start/Pause
  - I'm Stuck
  - Done with this step

### 3. Adaptive AI (The Innovation)
**File:** `lib/ai/gemini.ts` → `adaptTask()`

When user clicks "I'm Stuck" and selects a reason:

```
Input: 
- Current step: "Practice subnetting"
- Reason: "This feels too big"

Output:
- Acknowledgment: "That's okay. Let's make it smaller."
- New step: "Find ONE subnetting problem and solve it (5 min)"
- Support: "You're doing great. Focus on just this one."
```

**Strategies:**
- `smaller_step` — Break down further
- `clarify` — Provide example/explanation
- `take_break` — Suggest 5-min break
- `simplify_all` — Reduce everything to basics
- `be_specific` — Give exact action

### 4. Personalization
**File:** `app/(app)/onboarding/page.tsx`

Onboarding collects:
- Preferred focus duration
- Support style preference
- Common challenges

This data is stored in localStorage and passed to AI for personalized breakdowns.

## 🔒 Security

### Current Implementation (MVP)
- User data stored in localStorage
- No authentication backend (demo-only)
- No sensitive data transmission

### Production Recommendations
- Implement proper authentication (NextAuth.js, Firebase Auth)
- Use MongoDB Atlas for data persistence
- Environment variables for API keys
- HTTPS only
- Rate limiting on AI endpoints
- Input validation and sanitization

### API Key Security
- `GEMINI_API_KEY` stored only in `.env.local`
- Never exposed to frontend
- Never committed to Git
- Used only in server-side functions

## 🧩 Component System

### Button Component
```tsx
<Button variant="primary" | "secondary" | "ghost" | "danger" size="sm" | "md" | "lg">
  Click me
</Button>
```

### Card Component
```tsx
<Card variant="default" | "elevated" | "outlined">
  <CardHeader>Header</CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Modal Component
```tsx
<Modal isOpen={true} onClose={() => {}} title="Title">
  Content
</Modal>
```

### Input Component
```tsx
<Input
  label="Email"
  type="email"
  error="Error message"
  helperText="Helper text"
/>
```

## 🎨 Design System

### Color Palette
- **Primary:** `#5B5CE2` (Deep Indigo)
- **Primary Dark:** `#4142B5`
- **Accent Lavender:** `#8B7CF6`
- **Accent Mint:** `#A7E8D5`
- **Success:** `#35B779`
- **Warning:** `#F4B942`
- **Error:** `#E76F78`
- **Text Primary:** `#172033`
- **Text Secondary:** `#667085`
- **Border:** `#E7EAF0`
- **Background:** `#F8FAFC`

### Typography
- **Hero:** 56-72px, Bold
- **H1:** 40-48px, Bold
- **H2:** 30-36px, Bold
- **H3:** 24px, Semibold
- **Body:** 16px, Regular
- **Small:** 14px, Regular

### Spacing
Uses Tailwind default scale (4px base unit)

### Animations
- `fade-in` — Opacity transition
- `slide-up` — Slide from bottom
- `step-appear` — Gentle scale + fade

## 🤖 AI Integration

### Gemini API Usage

**Model:** `gemini-1.5-flash` (fast, cost-effective)

**Task Breakdown Prompt Structure:**
```
SYSTEM PROMPT: You are an adaptive study planning assistant...
USER TASK: The academic task to break down
USER PREFERENCES: Focus time, support style, challenges
OUTPUT SCHEMA: Required JSON structure
```

**Adaptation Prompt Structure:**
```
SYSTEM PROMPT: You are an adaptive learning assistant...
CURRENT CONTEXT: Task, step, stuck reason
USER FEEDBACK: Optional additional context
OUTPUT SCHEMA: Adaptation response structure
```

### Response Validation
Uses Zod schemas to validate AI output before rendering:

```typescript
const schema = z.object({
  steps: z.array(z.object({
    title: z.string(),
    duration: z.number(),
    difficulty: z.enum(['easy', 'medium', 'hard'])
  }))
});

const validated = schema.parse(aiResponse);
```

### Fallback Planner
If AI unavailable, deterministic planner provides:
- Generic steps based on task type (exam, assignment, presentation, etc.)
- Reasonable time estimates
- Supportive messaging

## 📊 Data Models

### User
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Task
```typescript
interface Task {
  id: string;
  userId: string;
  originalTask: string;
  taskSummary: string;
  steps: TaskStep[];
  estimatedTotal: number;
  createdAt: Date;
  status: "active" | "completed" | "abandoned";
}
```

### TaskStep
```typescript
interface TaskStep {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: "easy" | "medium" | "hard";
  tip?: string;
  completed: boolean;
}
```

## 🧪 Testing

### Manual Testing Checklist

**Landing Page:**
- [ ] All sections visible and readable
- [ ] Navigation links work
- [ ] CTAs visible and clickable
- [ ] Responsive on mobile/tablet/desktop
- [ ] Animations smooth and respect prefers-reduced-motion

**Authentication:**
- [ ] Sign up creates new user
- [ ] Sign in works with existing user
- [ ] Passwords hashed (if using email/password)
- [ ] Navigation to onboarding after signup

**Onboarding:**
- [ ] All 3 steps work
- [ ] Preferences saved to localStorage
- [ ] Can navigate back/forward
- [ ] Button disabled until selections made

**Dashboard:**
- [ ] Greeting displays user name
- [ ] Task input accepts text
- [ ] "Build my plan" button triggers API call
- [ ] Example task buttons prefill input

**Task Breakdown:**
- [ ] AI response displayed correctly
- [ ] Steps show with proper formatting
- [ ] Progress bar accurate
- [ ] "Start Focus Mode" button navigates correctly

**Focus Mode (CRITICAL):**
- [ ] Current step displays prominently
- [ ] Timer works (start/pause)
- [ ] "I'm Stuck" modal appears and functions
- [ ] Adaptation works (AI returns adapted step)
- [ ] "Done" button progresses through steps
- [ ] Last step completion navigates to success page

**Responsive Design:**
- [ ] Test at 375px (mobile)
- [ ] Test at 768px (tablet)
- [ ] Test at 1440px (desktop)
- [ ] No horizontal overflow
- [ ] Touch targets at least 44x44px
- [ ] Text readable without zoom

**Accessibility:**
- [ ] Keyboard navigation (Tab through all interactive elements)
- [ ] Focus states visible
- [ ] Color contrast sufficient (WCAG AA)
- [ ] Screen reader compatible (use tools like NVDA or VoiceOver)
- [ ] prefers-reduced-motion respected

## 📱 Responsive Breakpoints

- **Mobile:** 320-375px
- **Tablet:** 768px
- **Desktop:** 1024px+
- **Large Desktop:** 1440px+

## ♿ Accessibility Features

✅ **Implemented:**
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Focus states on all interactive elements
- Color contrast (WCAG AA)
- Readable typography
- Animations respect prefers-reduced-motion
- Proper heading hierarchy
- Alt text on images (when present)
- Form labels associated with inputs

## 🚀 Deployment

### Vercel (Recommended)

```bash
# 1. Push to GitHub
git push origin main

# 2. Connect to Vercel
# Go to vercel.com, import repository

# 3. Set environment variables in Vercel dashboard
# GEMINI_API_KEY=your_api_key

# 4. Deploy automatically on push
```

### Docker (Alternative)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t focusflow .
docker run -p 3000:3000 -e GEMINI_API_KEY=your_key focusflow
```

## 📈 Future Improvements

### Short-term (Next Sprint)
- [ ] MongoDB integration for data persistence
- [ ] Proper authentication (NextAuth.js)
- [ ] Task history and analytics
- [ ] User settings page
- [ ] Dark mode option
- [ ] Email verification

### Medium-term (Next Quarter)
- [ ] Mobile app (React Native)
- [ ] Spaced repetition for returning tasks
- [ ] Integration with calendar apps
- [ ] Progress analytics dashboard
- [ ] Feedback loop for AI improvement
- [ ] Community features (study groups)

### Long-term (Future)
- [ ] Custom AI model fine-tuning
- [ ] Real-time collaboration
- [ ] Voice interface
- [ ] Integration with educational platforms (Canvas, Blackboard, etc.)
- [ ] Offline mode

## 🤝 Contributing

This is an IncludAI hackathon project. For development:

```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes and test locally
npm run dev

# Run TypeScript check
npm run type-check

# Commit with clear messages
git commit -m "feat: description of feature"

# Push and create Pull Request
git push origin feature/your-feature
```

## 📝 Important Notes

### Not a Medical Device
FocusFlow is an **educational productivity tool**, not a medical device. We do not:
- Diagnose ADHD, autism, anxiety, or any condition
- Claim to treat or cure any medical condition
- Provide medical or psychological advice
- Replace professional healthcare

### Privacy
- User task content is stored locally (MVP)
- No telemetry or tracking
- No data sold to third parties
- Clear privacy policy needed before production

### Accessibility
- Designed with neurodivergent students in mind
- No stereotyping or stigmatizing language
- Focuses on strengths and capabilities
- Different is not broken; it's just different

## 🆘 Troubleshooting

### "GEMINI_API_KEY is not set"
- [ ] Create `.env.local` file
- [ ] Add `GEMINI_API_KEY=your_key`
- [ ] Restart dev server (`npm run dev`)

### "Module not found: @google/generative-ai"
```bash
npm install @google/generative-ai
```

### "Gemini API errors"
- [ ] Check API key is valid
- [ ] Check API is enabled in Google Cloud Console
- [ ] Check rate limits not exceeded
- [ ] Check response format matches schema

### "localStorage is not defined" (SSR error)
- Ensure you're using `"use client"` directive
- Check component runs in browser context

### Build errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

## 📞 Support

For issues or questions:
1. Check this README
2. Review component comments
3. Check console for error messages
4. Create an issue in GitHub repository

## 📄 License

MIT License - See LICENSE file for details

## 👥 Team

Built for IncludAI Hackathon

---

**Remember:** FocusFlow's mission is to make the tool adapt to the student, not the other way around. Every feature should support this principle.

**Last Updated:** August 2024
