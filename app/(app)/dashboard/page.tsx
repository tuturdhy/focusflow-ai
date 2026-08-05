"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SmartNavbar from "@/components/layout/SmartNavbar";
import Link from "next/link";
import { Sparkles, Zap, CheckCircle2, AlertCircle, Clock } from "lucide-react";

export default function EnhancedDashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [taskInput, setTaskInput] = useState("");
  const [breakdown, setBreakdown] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("focusflow_auth_token");
    const user = localStorage.getItem("focusflow_current_user");
    
    if (!token) {
      router.push("/auth/login");
    } else if (user) {
      const userData = JSON.parse(user);
      setUserName(userData.name);
    }
  }, [router]);

  useEffect(() => {
    const generateBreakdown = async () => {
      if (!taskInput.trim()) return;

      setIsGenerating(true);
      setError(null);
      
      try {
        console.log("🔍 Generating breakdown for task:", taskInput);

        const response = await fetch("/api/breakdown", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            task: taskInput,
          }),
        });

        console.log("📡 API Response Status:", response.status);

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        console.log("✅ Breakdown received:", data);

        setBreakdown(data);
      } catch (err) {
        console.error("❌ Error generating breakdown:", err);
        setError(err instanceof Error ? err.message : "Failed to generate breakdown");
        setBreakdown(null);
      } finally {
        setIsGenerating(false);
      }
    };

    const timer = setTimeout(() => {
      generateBreakdown();
    }, 1000);

    return () => clearTimeout(timer);
  }, [taskInput]);

  const handleBuildPlan = () => {
    if (!breakdown) {
      setError("Please wait for the breakdown to be generated");
      return;
    }

    const taskId = `task_${Date.now()}`;
    const task = {
      id: taskId,
      originalTask: taskInput,
      createdAt: new Date().toISOString(),
      breakdown: breakdown,
    };

    localStorage.setItem(`task_${taskId}`, JSON.stringify(task));
    console.log("✅ Task saved to localStorage:", taskId);

    router.push(`/task/${taskId}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-primary-50/20 to-accent-lavender/10 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent-lavender/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary-300/5 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />

      {/* Gradient line separators */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent" />

      <SmartNavbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Header with animation */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-primary-500" />
            <span className="text-sm font-semibold text-primary-600">Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-text-primary to-primary-600 bg-clip-text text-transparent mb-2">
            Welcome, {userName}!
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl">
            Let's break down your tasks into small, manageable steps
          </p>
        </div>

        {/* Main Input Card */}
        <div className="mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="bg-white rounded-2xl shadow-lg border border-primary-100/50 overflow-hidden hover:shadow-xl transition-all duration-300">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-primary-50 to-accent-lavender/20 px-8 py-6 border-b border-primary-100/50">
              <label className="flex items-center gap-3 text-lg font-semibold text-text-primary">
                <Zap className="w-5 h-5 text-primary-600" />
                What do you want to learn or accomplish today?
              </label>
            </div>

            {/* Card Body */}
            <div className="p-8 space-y-4">
              {/* Input with animation */}
              <input
                type="text"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="e.g., Learn calculus, finish my essay, prepare for exam..."
                className={`w-full px-6 py-4 text-lg border-2 rounded-xl font-medium transition-all duration-300 outline-none placeholder-text-secondary/50
                  ${isFocused ? "border-primary-500 bg-primary-50/30 shadow-md" : "border-primary-100 bg-white hover:border-primary-200"}
                `}
              />

              {/* Status Messages */}
              <div className="min-h-6">
                {isGenerating && (
                  <div className="flex items-center gap-2 text-primary-600 font-medium animate-fade-in">
                    <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse" />
                    Generating breakdown...
                  </div>
                )}

                {error && (
                  <div className="flex items-center gap-2 text-red-600 font-medium animate-fade-in">
                    <AlertCircle className="w-5 h-5" />
                    {error}
                  </div>
                )}

                {breakdown && !isGenerating && (
                  <div className="flex items-center gap-2 text-green-600 font-medium animate-fade-in">
                    <CheckCircle2 className="w-5 h-5" />
                    Breakdown ready! ({breakdown.steps?.length} steps)
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <button
                onClick={handleBuildPlan}
                disabled={!breakdown || isGenerating}
                className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 transform
                  ${breakdown && !isGenerating 
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 cursor-pointer" 
                    : "bg-gray-200 text-gray-500 cursor-not-allowed opacity-60"
                  }
                `}
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </span>
                ) : (
                  "Build My Plan"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Breakdown Preview Card */}
        {breakdown && (
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="bg-white rounded-2xl shadow-lg border border-primary-100/50 overflow-hidden">
              {/* Card Header */}
              <div className="bg-gradient-to-r from-primary-50 to-accent-lavender/20 px-8 py-6 border-b border-primary-100/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-primary-600" />
                    <h2 className="text-2xl font-bold text-text-primary">
                      Your Breakdown
                    </h2>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                      {breakdown.steps?.length} steps
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-primary-600">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold">{breakdown.totalTime}m</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 space-y-6">
                {/* Encouragement Quote */}
                <div className="bg-gradient-to-br from-primary-50/50 to-accent-lavender/20 rounded-xl p-6 border border-primary-100/50">
                  <p className="text-lg text-text-primary italic font-medium">
                    "{breakdown.encouragement}"
                  </p>
                </div>

                {/* Steps Grid */}
                <div className="space-y-3">
                  {breakdown.steps?.map((step: any, idx: number) => (
                    <div
                      key={idx}
                      className="group bg-gradient-to-br from-primary-50/30 to-accent-lavender/10 hover:from-primary-50/60 hover:to-accent-lavender/30 border border-primary-100/50 rounded-xl p-6 transition-all duration-300 hover:shadow-md hover:border-primary-200 cursor-pointer"
                      style={{ animationDelay: `${0.2 + idx * 0.05}s` }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white font-bold flex items-center justify-center text-sm group-hover:scale-110 transition-transform">
                              {idx + 1}
                            </div>
                            <h3 className="text-lg font-semibold text-text-primary group-hover:text-primary-600 transition-colors">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-text-secondary ml-11 mb-3">
                            {step.description}
                          </p>
                          <div className="flex items-center gap-4 ml-11">
                            <span className="text-sm font-medium text-primary-600 bg-primary-100/50 px-3 py-1 rounded-full">
                              Difficulty: {step.difficulty}
                            </span>
                          </div>
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <span className="text-2xl font-bold text-primary-500 group-hover:text-primary-600 transition-colors">
                            {step.duration}m
                          </span>
                          <p className="text-xs text-text-secondary">minutes</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total Time Card */}
                <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-6 text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Clock className="w-6 h-6" />
                      <div>
                        <p className="text-sm font-medium opacity-90">Total Estimated Time</p>
                        <p className="text-3xl font-bold">{breakdown.totalTime} minutes</p>
                      </div>
                    </div>
                    <div className="text-right opacity-80">
                      <p className="text-sm">≈ {Math.ceil(breakdown.totalTime / 60)} hour{breakdown.totalTime >= 60 ? "s" : ""}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </main>
  );
}