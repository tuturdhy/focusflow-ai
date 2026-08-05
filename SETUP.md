# FocusFlow AI - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Get Gemini API Key (2 minutes)
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Click "Get API Key"
3. Create new project or use existing
4. Copy your API key

### Step 2: Clone & Install (2 minutes)
```bash
# Clone repository
git clone https://github.com/yourusername/focusflow-ai.git
cd focusflow-ai

# Install dependencies
npm install
```

### Step 3: Configure Environment (1 minute)
```bash
# Create environment file
cp .env.example .env.local

# Add your API key (use your favorite editor)
# Open .env.local and add:
# GEMINI_API_KEY=your_api_key_here
```

### Step 4: Run Local Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser! 🎉

---

## 🧪 Testing the Complete Flow

### Demo Login Credentials
No credentials needed! The MVP uses demo authentication:
- **Email:** anything@example.com
- **Password:** anything

### Suggested Testing Sequence

1. **Landing Page**
   - Visit home page
   - Scroll through all sections
   - Click "Get Started"

2. **Sign Up**
   - Fill in name, email, password
   - Click "Create account"

3. **Onboarding**
   - Choose focus duration (e.g., 10 minutes)
   - Select support styles (e.g., "Gentle encouragement")
   - Select challenges (e.g., "Starting tasks")
   - Click "Get Started"

4. **Create Your First Task**
   - On dashboard, enter: "Prepare for my networking exam"
   - Click "Build my plan"
   - Wait for AI to generate breakdown (10-15 seconds)

5. **Review Task Breakdown**
   - See AI-generated steps
   - Read descriptions and tips
   - Click "Start Focus Mode"

6. **Focus Mode (The Magic)**
   - See the current step displayed clearly
   - Click "▶ Start" to begin timer
   - After a few seconds, click "I'm stuck"
   - Select "This feels too big"
   - Watch AI adapt the step!
   - Click "Done with this step" to proceed
   - Complete remaining steps

7. **Success Page**
   - See completion message
   - Click "Start another task" or "Back to dashboard"

---

## 🛠️ Development Workflow

### Available Commands

```bash
# Development server (hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check (no build)
npm run type-check

# Run linter
npm run lint
```

### Project Structure Overview

```
focusflow-ai/
├── app/                 # Next.js pages and layouts
├── components/          # React components
├── lib/                 # Utilities and services
├── types/               # TypeScript types
├── public/              # Static files
├── tailwind.config.ts   # Styling config
├── tsconfig.json        # TypeScript config
└── .env.local           # Environment variables (create this)
```

---

## 🎯 Key Files to Understand

### 1. **Task Breakdown AI** (`lib/ai/gemini.ts`)
- Converts user task to structured steps
- Uses Gemini API with schema validation
- Falls back to deterministic planner if AI unavailable

### 2. **Focus Mode** (`app/(app)/focus/[id]/page.tsx`)
- Clean interface for focused work
- Timer functionality
- "I'm Stuck" modal trigger

### 3. **Adaptation Logic** (`lib/ai/gemini.ts` → `adaptTask()`)
- Takes stuck reason from user
- AI generates adapted step
- Returns new step to Focus Mode

### 4. **Authentication** (`components/auth/AuthContext.tsx`)
- Demo auth with localStorage
- Can be upgraded to real auth service

---

## 🚀 Deploying to Vercel

### Option A: GitHub to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial FocusFlow commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import GitHub repository
   - Select `focusflow-ai`

3. **Set Environment Variables**
   - In Vercel dashboard: Settings → Environment Variables
   - Add `GEMINI_API_KEY` with your API key value

4. **Deploy**
   - Click "Deploy"
   - Watch it build and deploy
   - Get your live URL!

### Option B: Command Line Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable when prompted
# Or use:
vercel env add GEMINI_API_KEY
vercel redeploy
```

---

## 🔍 Common Issues & Solutions

### Issue: "Module not found"
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: "GEMINI_API_KEY is not defined"
```bash
# Check .env.local exists and has correct key
cat .env.local

# Should show:
# GEMINI_API_KEY=sk-...
```

### Issue: "API request failed"
- Check internet connection
- Verify API key is valid
- Check Gemini API quota in Google Cloud Console
- Try fallback planner (works without API)

### Issue: "Build fails"
```bash
# Clear Next.js cache
rm -rf .next

# Try building again
npm run build
```

### Issue: "Port 3000 already in use"
```bash
# Use different port
npm run dev -- -p 3001
```

---

## 📊 Demo Task Ideas

Try these tasks to see FocusFlow in action:

1. **"Study for my organic chemistry midterm"**
   - Shows chemistry-focused steps
   - Good for demonstrating domain awareness

2. **"Write a 5-page essay about climate change"**
   - Shows writing task breakdown
   - Demonstrates task structure adaptation

3. **"Prepare a 15-minute presentation on neural networks"**
   - Shows presentation-specific steps
   - Good for tech audience

4. **"Learn Python basics in 2 hours"**
   - Shows programming progression
   - Demonstrates difficulty scaling

5. **"Review Spanish vocabulary for oral exam"**
   - Shows language learning approach
   - Demonstrates language-specific adaptation

---

## 🎬 Demo Script for Hackathon

**Duration: 3 minutes**

```
0:00 - 0:10
"FocusFlow solves a real problem: students know what they need 
to do, but don't know where to start."

0:10 - 0:30
Show landing page
"Traditional tools force students to adapt to rigid workflows."

0:30 - 1:00
Create a task: "Prepare for my networking exam"
"FocusFlow breaks this down into small, manageable steps."

1:00 - 1:30
Show Focus Mode with first step
"Clean interface. One step. That's it."

1:30 - 2:00
Click "I'm stuck" → Select "This feels too big"
"But when students get stuck, here's the magic..."
Watch AI adapt the step
"The plan adapts. In real-time. To what the student needs."

2:00 - 2:30
Complete a step or two
Show progress

2:30 - 3:00
Closing:
"Don't make the student adapt to the tool.
Make the tool adapt to the student."
Show FocusFlow logo and message
```

---

## 🆘 Need Help?

### Check These First:
1. ✅ Is `.env.local` created with `GEMINI_API_KEY`?
2. ✅ Are you on `localhost:3000` (or configured port)?
3. ✅ Is the dev server running (`npm run dev`)?
4. ✅ Did you wait 10-15 seconds for AI response?

### Debug Mode:
Open browser console (F12) and look for errors:
- Network tab shows API calls
- Console tab shows error messages
- Application tab shows localStorage data

### Fallback Testing:
If Gemini API fails, the app shows fallback steps:
- Proves app is resilient
- Uses deterministic planner
- Good for demo if API unavailable

---

## 📚 Learn More

- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Google Gemini API:** https://ai.google.dev/docs
- **TypeScript:** https://www.typescriptlang.org/docs/

---

**Ready to build? Start with: `npm install && npm run dev`**
