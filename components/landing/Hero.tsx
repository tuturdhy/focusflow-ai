"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { ArrowRight, Zap } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-background to-white pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-hero leading-tight mb-4">
                Your brain doesn't need more pressure.
                <span className="block text-primary-500">
                  It needs a better starting point.
                </span>
              </h1>

              <p className="text-xl text-text-secondary leading-relaxed">
                FocusFlow AI turns overwhelming study tasks into small, manageable steps — 
                then adapts the plan when you get stuck.
              </p>
            </div>

            <div className="flex gap-4 flex-wrap">
              <Link href="auth/register">
                <Button size="lg" className="gap-2">
                  Start focusing
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button variant="secondary" size="lg" className="gap-2">
                  <Zap className="w-5 h-5" />
                  See how it works
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-8">
              <div>
                <p className="text-2xl font-bold text-primary-500">Adaptive AI</p>
                <p className="text-sm text-text-secondary">Plans that grow with you</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-primary-500">Calm Interface</p>
                <p className="text-sm text-text-secondary">Less stress, more focus</p>
              </div>
            </div>
          </div>

          {/* Right: Product Visual */}
          <div className="relative h-full min-h-96 animate-slide-up">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-accent-lavender/20 rounded-2xl" />
            
            <div className="relative p-8 space-y-4">
              {/* Mockup Task Card */}
              <div className="bg-white rounded-xl p-6 shadow-lg space-y-4">
                <div className="text-sm font-semibold text-primary-500">
                  Your task
                </div>
                <p className="text-lg font-medium text-text-primary">
                  Prepare for my networking exam
                </p>
              </div>

              {/* Generated Steps */}
              <div className="space-y-3 pl-4">
                {[
                  { title: "Review IP addressing", time: "10 min", icon: "📚" },
                  { title: "Practice subnetting", time: "10 min", icon: "✍️" },
                  { title: "Take practice quiz", time: "15 min", icon: "❓" },
                ].map((step, idx) => (
                  <div
                    key={idx}
                    className="animate-step-appear"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                        {step.icon}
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
              <div className="pt-4 flex items-center gap-2 text-sm text-primary-600 font-medium">
                <Zap className="w-4 h-4" />
                AI-powered breakdown
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
