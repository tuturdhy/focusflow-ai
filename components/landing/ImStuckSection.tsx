"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export const ImStuckSection: React.FC = () => {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  const reasons = [
    "This feels too big",
    "I don't understand",
    "I can't focus",
    "I'm overwhelmed",
    "I don't know what to do next",
  ];

  const adaptations: { [key: string]: { old: string; new: string } } = {
    "This feels too big": {
      old: "Study all of networking for 2 hours",
      new: "Read 1 page about VLANs (5 minutes)",
    },
    "I don't understand": {
      old: "Review the OSI model",
      new: "Find ONE diagram explaining layers 1-3",
    },
    "I can't focus": {
      old: "Study for 50 minutes",
      new: "Study for 5 minutes, then take a break",
    },
    "I'm overwhelmed": {
      old: "Master TCP/IP protocols",
      new: "Write down what TCP stands for",
    },
    "I don't know what to do next": {
      old: "Practice subnetting",
      new: "Type: 192.168.1.0/24 — find the network address",
    },
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-h2 mb-4">The Signature Feature</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            When you get stuck, FocusFlow adapts — not you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: I'm Stuck Interface */}
          <div className="space-y-6">
            <div className="bg-primary-50 rounded-xl p-8 border border-primary-100">
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="w-6 h-6 text-primary-600" />
                <h3 className="font-semibold text-text-primary">
                  What's getting in your way?
                </h3>
              </div>

              <div className="space-y-3">
                {reasons.map((reason) => (
                  <button
                    key={reason}
                    onClick={() => setSelectedReason(reason)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-smooth ${
                      selectedReason === reason
                        ? "bg-primary-500 text-white"
                        : "bg-white text-text-primary border border-border hover:border-primary-300"
                    }`}
                  >
                    {reason}
                  </button>
                ))}
              </div>

              {selectedReason && (
                <Button variant="primary" className="w-full mt-6">
                  Adapt my plan
                </Button>
              )}
            </div>
          </div>

          {/* Right: Adaptation Preview */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-text-secondary mb-2">
                Original step
              </p>
              <Card className="bg-error/5 border-error/20">
                <CardContent>
                  <p className="text-text-primary font-medium">
                    {selectedReason
                      ? adaptations[selectedReason]?.old
                      : "Select a reason to see the adaptation"}
                  </p>
                </CardContent>
              </Card>
            </div>

            {selectedReason && (
              <>
                <div className="flex justify-center">
                  <div className="text-3xl text-success">↓</div>
                </div>

                <div>
                  <p className="text-sm font-medium text-text-secondary mb-2">
                    Adapted step
                  </p>
                  <Card className="bg-success/5 border-success/20 border-2">
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                          <p className="text-text-primary font-medium">
                            {adaptations[selectedReason]?.new}
                          </p>
                        </div>
                        <p className="text-sm text-text-secondary">
                          That's okay. Let's make it smaller and more specific.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-16 bg-primary-50 rounded-xl p-8 border border-primary-100">
          <h3 className="text-h3 mb-4">Why This Matters</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Real-Time Adaptation",
                description:
                  "Instead of abandoning the plan, FocusFlow adjusts it to your current state.",
              },
              {
                title: "No Judgment",
                description:
                  "Getting stuck is normal. The system responds with support, not frustration.",
              },
              {
                title: "Keeps You Moving",
                description:
                  "You get a new, concrete next step within seconds. No decision fatigue.",
              },
            ].map((item, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-text-primary mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-text-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
