"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Card, CardContent, CardHeader } from "@/components/common/Card";
import { CheckCircle2 } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({
    focusMinutes: "15",
    supportStyle: [] as string[],
    challenges: [] as string[],
  });

  const handleToggle = (
    field: "supportStyle" | "challenges",
    value: string
  ) => {
    setPreferences((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      localStorage.setItem("focusflow_preferences", JSON.stringify(preferences));
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-white py-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full ${
                  s <= step ? "bg-primary-500" : "bg-border"
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-text-secondary mt-2">
            Step {step} of 3
          </p>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            {step === 1 && (
              <h1 className="text-h2">How long do you prefer to focus?</h1>
            )}
            {step === 2 && (
              <h1 className="text-h2">What's your preferred support style?</h1>
            )}
            {step === 3 && (
              <h1 className="text-h2">What usually makes tasks difficult?</h1>
            )}
            <p className="text-text-secondary mt-2">
              These preferences help FocusFlow personalize your experience
            </p>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {step === 1 && (
                <div className="space-y-3">
                  {["5", "10", "15", "25"].map((minutes) => (
                    <button
                      key={minutes}
                      onClick={() =>
                        setPreferences((prev) => ({
                          ...prev,
                          focusMinutes: minutes,
                        }))
                      }
                      className={`w-full p-4 rounded-lg border-2 transition-smooth text-left ${
                        preferences.focusMinutes === minutes
                          ? "border-primary-500 bg-primary-50"
                          : "border-border hover:border-primary-300"
                      }`}
                    >
                      <p className="font-semibold text-text-primary">
                        {minutes} minutes
                      </p>
                      <p className="text-sm text-text-secondary mt-1">
                        Perfect for focused work sessions
                      </p>
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  {[
                    { value: "gentle", label: "Gentle encouragement" },
                    { value: "direct", label: "Direct instructions" },
                    { value: "simple", label: "Simple explanations" },
                    { value: "detailed", label: "Step-by-step guidance" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() =>
                        handleToggle("supportStyle", option.value)
                      }
                      className={`w-full p-4 rounded-lg border-2 transition-smooth text-left flex items-center gap-3 ${
                        preferences.supportStyle.includes(option.value)
                          ? "border-primary-500 bg-primary-50"
                          : "border-border hover:border-primary-300"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                          preferences.supportStyle.includes(option.value)
                            ? "border-primary-500 bg-primary-500"
                            : "border-border"
                        }`}
                      >
                        {preferences.supportStyle.includes(option.value) && (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-text-primary">
                          {option.label}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3">
                  {[
                    { value: "starting", label: "Starting tasks" },
                    { value: "understanding", label: "Understanding concepts" },
                    { value: "focusing", label: "Staying focused" },
                    { value: "overwhelmed", label: "Feeling overwhelmed" },
                    { value: "next_steps", label: "Knowing what to do next" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleToggle("challenges", option.value)}
                      className={`w-full p-4 rounded-lg border-2 transition-smooth text-left flex items-center gap-3 ${
                        preferences.challenges.includes(option.value)
                          ? "border-primary-500 bg-primary-50"
                          : "border-border hover:border-primary-300"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                          preferences.challenges.includes(option.value)
                            ? "border-primary-500 bg-primary-500"
                            : "border-border"
                        }`}
                      >
                        {preferences.challenges.includes(option.value) && (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-text-primary">
                          {option.label}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Button */}
            <div className="mt-8 flex gap-4">
              {step > 1 && (
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </Button>
              )}
              <Button
                className="flex-1"
                onClick={handleNext}
                disabled={
                  (step === 2 && preferences.supportStyle.length === 0) ||
                  (step === 3 && preferences.challenges.length === 0)
                }
              >
                {step === 3 ? "Get Started" : "Next"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
