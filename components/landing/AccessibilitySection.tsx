"use client";

import React from "react";
import { Card, CardContent } from "@/components/common/Card";
import { CheckCircle2 } from "lucide-react";

export const AccessibilitySection: React.FC = () => {
  const features = [
    "Keyboard navigation throughout the entire application",
    "High contrast colors meeting WCAG AA standards",
    "Screen reader friendly with proper semantic HTML",
    "Visible focus states on all interactive elements",
    "Respects prefers-reduced-motion for accessibility",
    "Readable typography with generous line height",
    "Mobile-first responsive design",
    "Clear labels and ARIA annotations where needed",
  ];

  return (
    <section id="accessibility" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="text-h2 mb-6">Accessibility Built In</h2>
            <p className="text-lg text-text-secondary mb-8">
              Different learners need different things. Accessibility isn't optional—it's core to how FocusFlow is built.
            </p>

            <div className="space-y-4">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-1" />
                  <span className="text-text-primary">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Principles */}
          <div className="space-y-6">
            <Card variant="elevated">
              <CardContent>
                <h3 className="text-h3 mb-3">Design Principle</h3>
                <p className="text-text-secondary">
                  "The tool adapts to the student. Not the other way around."
                </p>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardContent>
                <h3 className="text-h3 mb-3">Different Doesn't Mean Broken</h3>
                <p className="text-text-secondary">
                  ADHD, autism, anxiety, dyslexia — different brains work differently. FocusFlow is designed to meet you where you are.
                </p>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardContent>
                <h3 className="text-h3 mb-3">Inclusive Education</h3>
                <p className="text-text-secondary">
                  No medical claims. No stereotypes. Just tools designed with respect for how different students learn.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
