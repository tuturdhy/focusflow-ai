# FocusFlow AI - Architecture & Technical Design

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (Browser)                   │
├─────────────────────────────────────────────────────────────┤
│  Landing Page → Auth Pages → App (Protected Routes)         │
│  • React Components                                         │
│  • Zustand (State Management)                              │
│  • localStorage (Data)                                      │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼ HTTP/JSON
┌─────────────────────────────────────────────────────────────┐
│              API LAYER (Next.js Route Handlers)             │
├─────────────────────────────────────────────────────────────┤
│  POST /api/breakdown    - Generate task breakdown          │
│  POST /api/adapt        - Adapt stuck step                 │
│  GET  /api/user        - Get user data                     │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼ HTTPS
┌─────────────────────────────────────────────────────────────┐
│               AI SERVICE LAYER (Gemini API)                 │
├─────────────────────────────────────────────────────────────┤
│  • Task Breakdown (Structured Output)                       │
│  • Adaptation (Real-time Adjustment)                        │
│  • Fallback Planner (Deterministic)                         │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App (Root)
├── Page (Landing)
│   ├── Navbar
│   ├── Hero
│   ├── ProblemSection
│   ├── HowItWorksSection
│   ├── ImStuckSection
│   ├── FeaturesSection
│   ├── AccessibilitySection
│   └── Footer
│
├── Auth Pages (Protected)
│   ├── /auth/login
│   │   └── LoginForm
│   └── /auth/register
│       └── RegisterForm
│
└── App Pages (Fully Protected)
    ├── /onboarding
    │   └── OnboardingForm (3-step)
    ├── /dashboard
    │   └── TaskInput
    │       └── Examples
    ├── /task/[id]
    │   └── TaskBreakdown
    │       └── StepCards
    ├── /focus/[id]
    │   ├── Timer
    │   ├── CurrentStep
    │   └── StuckModal
    └── /completion/[id]
        └── SuccessMessage
```

## Data Flow

### Task Creation Flow
```
User Input
    ↓
Dashboard Component
    ↓
Create Task Object (localStorage)
    ↓
Navigate to /task/[id]
    ↓
Load Task from localStorage
    ↓
Call /api/breakdown
    ↓
Gemini API Processes
    ↓
Validate with Zod Schema
    ↓
Store breakdown in localStorage
    ↓
Display TaskBreakdown Component
```

### Focus Mode Flow
```
User clicks "Start Focus"
    ↓
Load breakdown from localStorage
    ↓
Initialize Focus Component
    ↓
Display current step
    ↓
User actions:
├─ Start Timer ──→ setInterval updates timeElapsed
├─ I'm Stuck ───→ Show Modal
│               └─ Select Reason
│               └─ Call /api/adapt
│               └─ Gemini adapts step
│               └─ Update Component
├─ Done ────────→ Move to next step
│               └─ Reset state
│               └─ Update UI
└─ Last Step ───→ Navigate to completion page
```

### Adaptation Flow (Most Important)
```
USER INTERACTION
│
User clicks "I'm Stuck"
    ↓
Select Reason:
├─ too_big           (Task feels too big)
├─ dont_understand   (Don't understand)
├─ cant_focus        (Can't focus)
├─ overwhelmed       (Feeling overwhelmed)
└─ dont_know_next    (Don't know next step)
    ↓
FRONTEND: Modal closes, shows loading state
    ↓
BACKEND: /api/adapt Route Handler
    ├─ Receives: task, current step, reason
    ├─ Calls: adaptTask() from lib/ai/gemini
    │   └─ Builds prompt with context
    │   └─ Sends to Gemini API
    │   └─ Receives response
    │   └─ Validates with AdaptationSchema (Zod)
    │   └─ Returns structured data
    ├─ Returns: AdaptedStep
    └─ Status: 200 OK with JSON
    ↓
FRONTEND: Receives adapted step
    ├─ Updates state
    ├─ Resets timer
    ├─ Updates UI
    └─ User sees new, adapted step
    ↓
USER CONTINUES
```

## Authentication Flow (MVP)

```
SIGNUP:
Email + Password + Name
    ↓
Validate input
    ↓
Create User object in localStorage
    ↓
Navigate to /onboarding
    ↓
Collect preferences
    ↓
Save to localStorage
    ↓
Navigate to /dashboard

LOGIN:
Email + Password
    ↓
Validate credentials against localStorage
    ↓
Set authenticated user in AuthContext
    ↓
Navigate to /dashboard

PROTECTED ROUTES:
Every /app/* route checks:
    ├─ isAuthenticated? 
    └─ If no: redirect to /auth/login
```

## State Management Strategy

### Zustand vs Context

We use **Context API** for authentication (simple, built-in):
```typescript
// AuthContext provides:
- user (User | null)
- isLoading (boolean)
- isAuthenticated (boolean)
- login(), register(), logout()
```

### Component-Level State

Use **useState** for local component state:
```typescript
// Focus Mode component
const [currentStepIdx, setCurrentStepIdx] = useState(0)
const [timeElapsed, setTimeElapsed] = useState(0)
const [isRunning, setIsRunning] = useState(false)
```

### Persistent State

Use **localStorage**:
```typescript
// User data
localStorage.setItem('focusflow_user', JSON.stringify(user))

// Task data
localStorage.setItem(`task_${taskId}_breakdown`, JSON.stringify(breakdown))

// Preferences
localStorage.setItem('focusflow_preferences', JSON.stringify(preferences))
```

## API Design

### POST /api/breakdown

**Request:**
```json
{
  "task": "Prepare for my networking exam",
  "userPreferences": {
    "focusMinutes": 15,
    "supportStyle": ["gentle", "simple"],
    "challenges": ["starting", "overwhelmed"]
  }
}
```

**Response:**
```json
{
  "originalTask": "Prepare for my networking exam",
  "taskSummary": "A structured plan...",
  "steps": [
    {
      "id": "step_1",
      "title": "Review IP addressing",
      "description": "Start with basic IP structure...",
      "duration": 10,
      "difficulty": "easy",
      "tip": "Use flashcards for this"
    }
  ],
  "estimatedTotal": 45,
  "encouragement": "You've got this!"
}
```

### POST /api/adapt

**Request:**
```json
{
  "originalTask": "Prepare for my networking exam",
  "currentStep": "Review IP addressing",
  "stuckReason": "too_big",
  "userFeedback": "Optional additional context"
}
```

**Response:**
```json
{
  "acknowledgment": "That's okay. Let's make it smaller.",
  "strategy": "smaller_step",
  "newStep": {
    "title": "Review only IPv4 basics",
    "description": "Just focus on IPv4 for now...",
    "duration": 5,
    "difficulty": "easy",
    "specificAction": "Read one page about IPv4 address classes"
  },
  "supportMessage": "You're doing great. Focus on just this."
}
```

## Validation Strategy

### Input Validation

```typescript
// At component level
if (!taskInput.trim() || taskInput.length < 5) {
  setError("Task must be at least 5 characters");
  return;
}

// At API route level
const validation = z.object({
  task: z.string().min(5).max(500),
  userPreferences: z.optional(UserPreferencesSchema)
}).safeParse(body);

if (!validation.success) {
  return NextResponse.json(
    { error: "Invalid input" },
    { status: 400 }
  );
}
```

### AI Response Validation

```typescript
// Using Zod schemas
const validated = TaskBreakdownSchema.parse(aiResponse);

// If schema doesn't match, throws error
// Error caught, fallback returned
```

### TypeScript Type Safety

```typescript
// All data has proper types
const task: Task = { ... };
const step: TaskStep = { ... };

// Type errors caught at build time
npm run type-check
```

## Error Handling Strategy

### Client-Side

```typescript
try {
  const result = await generateTaskBreakdown(task, prefs);
  setBreakdown(result);
} catch (error) {
  setError("Failed to generate plan. Try again.");
  // Show friendly error, not technical details
}
```

### Server-Side

```typescript
try {
  // Process request
} catch (error) {
  console.error("Error details:", error);
  return NextResponse.json(
    { error: "Something went wrong" },
    { status: 500 }
  );
}
```

### Fallback Chain

```
Try AI → Fallback Planner → Error Message
   ↓
If Gemini API works: Use AI response
   ↓
If Gemini API fails: Use deterministic planner
   ↓
If both fail: Show error message with retry
```

## Performance Optimization

### Code Splitting
- Next.js automatically splits at route level
- Each page is its own chunk
- Faster initial load

### Image Optimization
- Use next/image component
- Automatic lazy loading
- WebP conversion
- Responsive sizes

### Component Memoization
```typescript
// Memoize expensive components
const TaskCard = memo(({ task }: TaskCardProps) => {
  // Only re-renders if task prop changes
});
```

### API Optimization
- Cache AI responses in localStorage
- Don't re-generate same task
- Avoid unnecessary API calls

## Security Measures

### Environment Variables
- API keys only in `.env.local`
- Never exposed to frontend
- Used only in server-side functions

### Input Sanitization
- Validate all user input
- Limit string lengths
- Prevent prompt injection

### Output Encoding
- No XSS vulnerabilities
- Proper escaping in JSX
- DOMPurify for user-generated content (if added)

### Authentication
- Session validation
- User ownership checks
- Protected routes

## Scalability Considerations

### Current (MVP)
- Works for single user on local browser
- localStorage for persistence
- No backend database needed
- No authentication backend

### Phase 1 (Early Production)
- Multiple users on shared server
- Move to MongoDB Atlas
- Implement proper authentication
- Add rate limiting

### Phase 2 (Growth)
- Database sharding
- Cache layer (Redis)
- CDN for static assets
- Load balancing

### Phase 3 (Scale)
- Microservices
- API gateway
- Kubernetes orchestration
- Multi-region deployment

## Monitoring & Observability

### Logging
```typescript
// Structure logs
console.log({
  timestamp: new Date(),
  level: 'INFO',
  action: 'task_created',
  userId: user.id,
  taskId: task.id
});
```

### Error Tracking
- Sentry integration (optional)
- Error boundaries (React)
- API error responses

### Performance Monitoring
- Lighthouse scores
- Core Web Vitals
- API response times
- User interaction metrics

## Testing Strategy

### Manual Testing
- User journey testing
- Edge case testing
- Device/browser testing
- Accessibility testing

### Automated Testing (Future)
```typescript
// Unit tests for utilities
// Integration tests for API routes
// E2E tests for user flows
// Example with Jest + React Testing Library
```

## Deployment Architecture

### Development
```
Local machine
→ npm run dev
→ http://localhost:3000
```

### Staging
```
GitHub (staging branch)
→ Vercel automatic deploy
→ staging.focusflow.com
```

### Production
```
GitHub (main branch)
→ Vercel automatic deploy
→ focusflow.vercel.app
→ Custom domain (optional)
```

## Database Schema (Future)

When moving to MongoDB:

```javascript
// Users Collection
{
  _id: ObjectId,
  email: String,
  name: String,
  password_hash: String,
  preferences: {
    focusMinutes: Number,
    supportStyle: [String],
    challenges: [String]
  },
  created_at: Date,
  updated_at: Date
}

// Tasks Collection
{
  _id: ObjectId,
  user_id: ObjectId,
  original_task: String,
  task_summary: String,
  steps: [{
    id: String,
    title: String,
    description: String,
    duration: Number,
    difficulty: String,
    completed: Boolean
  }],
  status: String,
  created_at: Date,
  completed_at: Date
}

// Adaptations Collection
{
  _id: ObjectId,
  user_id: ObjectId,
  task_id: ObjectId,
  stuck_reason: String,
  adapted_step: Object,
  created_at: Date
}
```

---

**This architecture prioritizes:**
1. **Simplicity** - MVP with minimal complexity
2. **Scalability** - Can grow from localStorage to full database
3. **Reliability** - Fallbacks for failures
4. **Security** - Secrets management and validation
5. **User Experience** - Fast, responsive, intuitive
