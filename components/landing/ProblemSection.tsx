"use client";

import React from "react";
import { Card, CardContent } from "@/components/common/Card";
import { AlertCircle, Brain, Zap } from "lucide-react";

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-h2 mb-4">
            Sometimes the hardest part is simply starting.
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Traditional productivity tools assume everyone works the same way. They don't.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: AlertCircle,
              title: "Overwhelming Tasks",
              description: "A big assignment feels like an impossible mountain to climb.",
            },
            {
              icon: Brain,
              title: "Different Brains",
              description: "ADHD, autism, anxiety — different minds need different support.",
            },
            {
              icon: Zap,
              title: "Rigid Systems",
              description: "Most tools force you to adapt to them, not the other way around.",
            },
          ].map((item, idx) => (
            <Card key={idx} variant="elevated">
              <CardContent>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <h3 className="text-h3">{item.title}</h3>
                  <p className="text-text-secondary">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Problem → Solution Visual */}
        <div className="relative">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Traditional Way */}
            <div className="space-y-6">
              <h3 className="text-h3 text-error">Traditional Workflow</h3>
              <div className="space-y-4">
                <div className="bg-error/10 rounded-lg p-4 border border-error/20">
                  <p className="font-medium text-text-primary">Large Task</p>
                  <p className="text-sm text-text-secondary mt-2">
                    "Prepare for my exam"
                  </p>
                </div>
                <div className="text-center text-2xl text-error">↓</div>
                <div className="bg-error/10 rounded-lg p-4 border border-error/20">
                  <p className="font-medium text-text-primary">Fixed Plan</p>
                  <p className="text-sm text-text-secondary mt-2">
                    "Study for 2 hours"
                  </p>
                </div>
                <div className="text-center text-2xl text-error">↓</div>
                <div className="bg-error/10 rounded-lg p-4 border border-error/20">
                  <p className="font-medium text-text-primary">You Adapt</p>
                  <p className="text-sm text-text-secondary mt-2">
                    "Hope this works for your brain"
                  </p>
                </div>
              </div>
            </div>

            {/* FocusFlow Way */}
            <div className="space-y-6">
              <h3 className="text-h3 text-success">FocusFlow Approach</h3>
              <div className="space-y-4">
                <div className="bg-success/10 rounded-lg p-4 border border-success/20">
                  <p className="font-medium text-text-primary">Large Task</p>
                  <p className="text-sm text-text-secondary mt-2">
                    "Prepare for my exam"
                  </p>
                </div>
                <div className="text-center text-2xl text-success">↓</div>
                <div className="bg-success/10 rounded-lg p-4 border border-success/20">
                  <p className="font-medium text-text-primary">AI Breakdown</p>
                  <p className="text-sm text-text-secondary mt-2">
                    "5-min steps based on YOUR needs"
                  </p>
                </div>
                <div className="text-center text-2xl text-success">↓</div>
                <div className="bg-success/10 rounded-lg p-4 border border-success/20">
                  <p className="font-medium text-text-primary">Get Stuck?</p>
                  <p className="text-sm text-text-secondary mt-2">
                    "Plan adapts in real-time"
                  </p>
                </div>
                <div className="text-center text-2xl text-success">↓</div>
                <div className="bg-success/10 rounded-lg p-4 border border-success/20">
                  <p className="font-medium text-text-primary">Continue</p>
                  <p className="text-sm text-text-secondary mt-2">
                    "The tool works for YOUR brain"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
