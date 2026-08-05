"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Card, CardContent } from "@/components/common/Card";
import { CheckCircle2, Home, Zap } from "lucide-react";

export default function CompletionPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-success/10 to-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardContent className="py-12 px-8 text-center space-y-8">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-12 h-12 text-success" />
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4">
            <h1 className="text-h2 text-text-primary">
              Nice work!
            </h1>
            <p className="text-lg text-text-secondary">
              You completed your task, one step at a time.
            </p>
            <p className="text-sm text-text-secondary">
              That's exactly how progress happens — small, manageable actions leading to big results.
            </p>
          </div>

          {/* Motivation */}
          <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
            <p className="font-semibold text-text-primary mb-2">
              🎯 You did something difficult
            </p>
            <p className="text-sm text-text-secondary">
              Focus on that. Progress matters more than perfection.
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-3 pt-4">
            <Button
              size="lg"
              className="w-full gap-2"
              onClick={() => router.push("/dashboard")}
            >
              <Zap className="w-5 h-5" />
              Start another task
            </Button>

            <Button
              variant="secondary"
              size="lg"
              className="w-full gap-2"
              onClick={() => router.push("/dashboard")}
            >
              <Home className="w-5 h-5" />
              Back to dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
