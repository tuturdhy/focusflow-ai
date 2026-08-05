"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils/cn";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "sticky top-0 z-40 w-full transition-smooth",
        isScrolled ? "bg-white border-b border-border shadow-sm" : "bg-background"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white">
              FF
            </div>
            <span className="hidden sm:inline">FocusFlow</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#how-it-works" className="text-text-secondary hover:text-text-primary transition-smooth">
              How It Works
            </Link>
            <Link href="#features" className="text-text-secondary hover:text-text-primary transition-smooth">
              Features
            </Link>
            <Link href="#accessibility" className="text-text-secondary hover:text-text-primary transition-smooth">
              Accessibility
            </Link>
            <Link href="#impact" className="text-text-secondary hover:text-text-primary transition-smooth">
              Impact
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/register">
              <Button>Get Started</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 hover:bg-background rounded-lg transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="px-4 py-4 space-y-4">
            <Link href="#how-it-works" className="block text-text-secondary hover:text-text-primary">
              How It Works
            </Link>
            <Link href="#features" className="block text-text-secondary hover:text-text-primary">
              Features
            </Link>
            <Link href="#accessibility" className="block text-text-secondary hover:text-text-primary">
              Accessibility
            </Link>
            <Link href="#impact" className="block text-text-secondary hover:text-text-primary">
              Impact
            </Link>
            <div className="flex gap-2 pt-4">
              <Link href="/login" className="flex-1">
                <Button variant="secondary" className="w-full">
                  Sign In
                </Button>
              </Link>
              <Link href="/register" className="flex-1">
                <Button className="w-full">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
