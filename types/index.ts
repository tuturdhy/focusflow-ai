// ============ USER & AUTH ============

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  userId: string;
  focusMinutes: 5 | 10 | 15 | 25;
  supportStyle: ("gentle" | "direct" | "simple" | "detailed")[];
  challenges: ("starting" | "understanding" | "focusing" | "overwhelmed" | "next_steps")[];
  updatedAt: Date;
}

// ============ TASKS & STEPS ============

export type Difficulty = "easy" | "medium" | "hard";

export interface TaskStep {
  id: string;
  title: string;
  description: string;
  duration: number; // minutes
  difficulty: Difficulty;
  tip?: string;
  completed: boolean;
  completedAt?: Date;
}

export interface Task {
  id: string;
  userId: string;
  originalTask: string;
  taskSummary: string;
  steps: TaskStep[];
  estimatedTotal: number;
  encouragement: string;
  createdAt: Date;
  completedAt?: Date;
  currentStepIndex: number;
  status: "active" | "completed" | "abandoned";
}

// ============ AI RESPONSES ============

export interface TaskBreakdownResponse {
  originalTask: string;
  taskSummary: string;
  steps: Array<{
    id: string;
    title: string;
    description: string;
    duration: number;
    difficulty: Difficulty;
    tip?: string;
  }>;
  estimatedTotal: number;
  encouragement: string;
}

export type StuckReason =
  | "too_big"
  | "dont_understand"
  | "cant_focus"
  | "overwhelmed"
  | "dont_know_next"
  | "other";

export interface AdaptationRequest {
  taskId: string;
  currentStepIndex: number;
  stuckReason: StuckReason;
  userFeedback?: string;
}

export interface AdaptedStep {
  title: string;
  description: string;
  duration: number;
  difficulty: Difficulty;
  specificAction: string;
}

export interface AdaptationResponse {
  acknowledgment: string;
  strategy: string;
  newStep: AdaptedStep;
  supportMessage: string;
}

// ============ FOCUS SESSION ============

export interface FocusSession {
  id: string;
  userId: string;
  taskId: string;
  stepIndex: number;
  startedAt: Date;
  endedAt?: Date;
  completed: boolean;
  adaptations: Adaptation[];
}

export interface Adaptation {
  id: string;
  sessionId: string;
  stuckReason: StuckReason;
  timestamp: Date;
  newStep: AdaptedStep;
}

// ============ API RESPONSES ============

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// ============ FEEDBACK ============

export type FeedbackSentiment = "too_much" | "just_right" | "too_simple";

export interface TaskFeedback {
  id: string;
  taskId: string;
  userId: string;
  sentiment: FeedbackSentiment;
  comment?: string;
  createdAt: Date;
}
