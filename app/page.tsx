"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { ArrowRight, Zap, Sparkles, CheckCircle2, AlertCircle, Brain, BarChart3, Heart, Settings, Focus } from "lucide-react";

export default function EnhancedLanding() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-background overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="min-h-screen bg-gradient-to-br from-background via-primary-50/30 to-accent-lavender/20 pt-20 pb-20 relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-lavender/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-primary-300/10 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* LEFT: Text with staggered animations */}
            <div className="space-y-8">
              {/* Animated badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium animate-fade-in">
                <Sparkles className="w-4 h-4" />
                AI-Powered Study Assistant
              </div>

              {/* Main heading with gradient */}
              <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Your brain doesn't need
                  <span className="block bg-gradient-to-r from-primary-500 via-primary-600 to-accent-purple bg-clip-text text-transparent">
                    more pressure.
                  </span>
                </h1>
                <p className="text-xl text-text-secondary leading-relaxed max-w-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
                  FocusFlow turns overwhelming study tasks into small, manageable steps — then adapts the plan when you get stuck. Built for ADHD, autism, anxiety, and every different brain.
                </p>
              </div>

              {/* CTA Buttons with hover effects */}
              <div className="flex gap-4 flex-wrap animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <Link href="/auth/register">
                  <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    Start focusing
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button variant="secondary" size="lg" className="gap-2 hover:bg-primary-100 transition-all duration-300">
                    <Zap className="w-5 h-5" />
                    See how it works
                  </Button>
                </Link>
              </div>

              {/* Stats row with animation */}
              <div className="flex items-center gap-6 pt-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
                <div className="group">
                  <p className="text-2xl font-bold text-primary-500 group-hover:text-primary-600 transition-colors">Adaptive AI</p>
                  <p className="text-sm text-text-secondary">Plans that grow with you</p>
                </div>
                <div className="h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
                <div className="group">
                  <p className="text-2xl font-bold text-primary-500 group-hover:text-primary-600 transition-colors">Calm Interface</p>
                  <p className="text-sm text-text-secondary">Less stress, more focus</p>
                </div>
              </div>
            </div>

            {/* RIGHT: Product Visual with parallax */}
            <div 
              className="relative h-full min-h-96"
              style={{
                transform: `translateY(${scrollY * 0.5}px)`,
                transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-accent-lavender/20 rounded-2xl" />
              
              <div className="relative p-8 space-y-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                {/* Task Card */}
                <div className="bg-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="text-sm font-semibold text-primary-500 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Your task
                  </div>
                  <p className="text-lg font-medium text-text-primary mt-3">
                    Prepare for my networking exam
                  </p>
                </div>

                {/* Generated Steps with stagger animation */}
                <div className="space-y-3 pl-4">
                  {[
                    { title: "Review IP addressing", time: "10 min", icon: Focus },
                    { title: "Practice subnetting", time: "10 min", icon: Zap },
                    { title: "Take practice quiz", time: "15 min", icon: CheckCircle2 },
                  ].map((step, idx) => (
                    <div
                      key={idx}
                      className="animate-slide-up hover:translate-x-2 transition-all duration-300"
                      style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
                    >
                      <div className="flex items-center gap-3 text-sm p-3 rounded-lg bg-white/50 hover:bg-white transition-colors">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-primary-600">
                          <step.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-text-primary">
                            {step.title}
                          </p>
                          <p className="text-xs text-text-secondary">{step.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Badge */}
                <div className="pt-4 flex items-center gap-2 text-sm text-primary-600 font-medium hover:text-primary-700 transition-colors">
                  <Zap className="w-4 h-4" />
                  AI-powered breakdown
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROBLEM SECTION ===== */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              Sometimes the hardest part is simply starting.
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Traditional productivity tools assume everyone works the same way. They don't.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Overwhelming Tasks",
                description: "A big assignment feels like an impossible mountain to climb.",
                icon: AlertCircle
              },
              {
                title: "Different Brains",
                description: "ADHD, autism, anxiety — different minds need different support.",
                icon: Brain
              },
              {
                title: "Rigid Systems",
                description: "Most tools force you to adapt to them, not the other way around.",
                icon: Settings
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-gradient-to-br from-background to-primary-50/20 rounded-xl border border-primary-100/50 hover:border-primary-300 hover:shadow-lg transition-all duration-300 animate-slide-up group cursor-pointer"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-text-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="py-20 bg-gradient-to-b from-background to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              How FocusFlow Works
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
              A simple four-step process that adapts to you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                number: 1,
                title: "Tell FocusFlow what you need to do",
                description: "Enter your task naturally: 'Prepare for my networking exam' or 'Finish my programming assignment'"
              },
              {
                number: 2,
                title: "AI breaks it into manageable actions",
                description: "FocusFlow analyzes your task and creates 4-6 specific, concrete steps you can actually do"
              },
              {
                number: 3,
                title: "Focus on one step at a time",
                description: "Clean, distraction-free Focus Mode shows only the current step. No overwhelm."
              },
              {
                number: 4,
                title: "If you get stuck, FocusFlow adapts",
                description: "Tell us what's wrong. The AI changes the plan in real-time to help you move forward."
              },
            ].map((step, index) => (
              <div
                key={step.number}
                className="p-8 bg-white rounded-xl border border-primary-100/50 hover:border-primary-300 hover:shadow-xl transition-all duration-300 animate-slide-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-primary-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              Designed for Different Brains
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Features that make studying accessible and achievable for everyone
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "AI Task Breakdown", description: "Turn overwhelming tasks into manageable actions in seconds." },
              { icon: Focus, title: "Focus Mode", description: "Clean interface showing only the current step. No distractions." },
              { icon: AlertCircle, title: "I'm Stuck Adaptation", description: "Tell us what's wrong. The plan adapts in real-time." },
              { icon: Heart, title: "Calm Interface", description: "Minimal design that reduces cognitive load." },
              { icon: BarChart3, title: "Progress Without Pressure", description: "Track progress positively. No performance anxiety." },
              { icon: Settings, title: "Personalization", description: "FocusFlow learns your preferences and adapts to you." },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-8 bg-gradient-to-br from-primary-50 to-accent-lavender/10 rounded-xl border border-primary-100/50 hover:border-primary-300 hover:shadow-lg transition-all duration-300 animate-slide-up group"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 mb-4 group-hover:scale-125 transition-transform duration-300">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-secondary">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-20 bg-gradient-to-b from-white to-background relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent" />
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
            Ready to focus on what matters?
          </h2>
          <p className="text-xl text-text-secondary mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Start with FocusFlow. No credit card required.
          </p>
          
          <div className="flex gap-4 flex-wrap justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Link href="/auth/register">
              <Button size="lg" className="shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Get Started Free
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="secondary" size="lg" className="hover:bg-primary-100 transition-all duration-300">
                Sign In
              </Button>
            </Link>
          </div>

          <div className="mt-16 p-8 bg-gradient-to-br from-primary-50 to-accent-lavender/10 rounded-xl border border-primary-100 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-success flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm text-text-secondary">
                  <strong>FocusFlow is an educational tool</strong>, not a medical device. We don't diagnose ADHD, autism, or any condition. We simply help you tackle tasks in a way that works for your brain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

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