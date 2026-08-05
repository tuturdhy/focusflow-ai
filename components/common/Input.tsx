import React from "react";
import { cn } from "@/lib/utils/cn";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label htmlFor={props.id} className="font-medium text-sm text-text-primary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "px-4 py-2 rounded-lg border border-border bg-white text-text-primary placeholder-text-secondary",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500",
            "transition-smooth disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-error focus-visible:outline-error",
            className
          )}
          {...props}
        />
        {error && <p className="text-error text-sm">{error}</p>}
        {helperText && !error && (
          <p className="text-text-secondary text-sm">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
