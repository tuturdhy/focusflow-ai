"use client";

import React from "react";
import { Card, CardContent } from "@/components/common/Card";
import {
  Zap,
  Focus,
  BarChart3,
  Lightbulb,
  Heart,
  Settings,
} from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "AI Task Breakdown",
    description:
      "Turn overwhelming tasks into 4-6 concrete, manageable actions in seconds.",
  },
  {
    icon: <Focus className="w-6 h-6" />,
    title: "Focus Mode",
    description:
      "Clean, distraction-free interface showing only the current step. No overwhelm.",
  },
  {
    icon: <AlertCircle className="w-6 h-6" />,
    title: "I'm Stuck Adaptation",
    description:
      "When you get stuck, tell FocusFlow why. The AI changes the plan in real-time.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Calm Interface",
    description:
      "Minimal, supportive design that reduces cognitive load instead of adding to it.",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Progress Without Pressure",
    description:
      "Track your progress positively. This is about progress, not performance.",
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Personalization",
    description:
      "FocusFlow learns your preferences and adapts the experience to match your needs.",
  },
];

import { AlertCircle } from "lucide-react";

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-h2 mb-4">Designed for Different Brains</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Features that make studying accessible and achievable for everyone
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              variant="elevated"
              className="animate-slide-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <CardContent>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600">
                    {feature.icon}
                  </div>
                  <h3 className="text-h3">{feature.title}</h3>
                  <p className="text-text-secondary text-sm">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
