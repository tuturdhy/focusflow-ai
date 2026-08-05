"use client";

import React from "react";
import { Card, CardContent } from "@/components/common/Card";

interface Step {
  number: number;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Tell FocusFlow what you need to do",
    description:
      "Enter your task naturally: 'Prepare for my networking exam' or 'Finish my programming assignment'",
  },
  {
    number: 2,
    title: "AI breaks it into manageable actions",
    description:
      "FocusFlow analyzes your task and creates 4-6 specific, concrete steps you can actually do",
  },
  {
    number: 3,
    title: "Focus on one step at a time",
    description:
      "Clean, distraction-free Focus Mode shows only the current step. No overwhelm.",
  },
  {
    number: 4,
    title: "If you get stuck, FocusFlow adapts",
    description:
      "Tell us what's wrong. The AI changes the plan in real-time to help you move forward.",
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-h2 mb-4">How FocusFlow Works</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            A simple four-step process that adapts to you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card variant="elevated">
                <CardContent>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-primary-500 text-white flex items-center justify-center font-bold text-lg">
                      {step.number}
                    </div>
                    <h3 className="text-h3 text-text-primary">
                      {step.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
