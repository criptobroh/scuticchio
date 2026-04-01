"use client";

import { cn } from "@/lib/utils";
import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: "dark" | "light";
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  variant?: "dark" | "light";
}

const inputVariants = {
  dark: "bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-accent-primary focus:ring-accent-primary",
  light:
    "bg-gray-100 border-gray-200 text-foreground-inverse placeholder:text-gray-400 focus:border-accent-blue focus:ring-accent-blue",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, variant = "dark", className, id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "block text-sm font-medium mb-2",
              variant === "dark" ? "text-white" : "text-foreground-inverse"
            )}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full px-4 py-3 rounded-lg border",
            "transition-colors duration-200",
            "focus:outline-none focus:ring-1",
            inputVariants[variant],
            error && "border-red-500 focus:border-red-500 focus:ring-red-500",
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, variant = "dark", className, id, ...props }, ref) => {
    const textareaId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(
              "block text-sm font-medium mb-2",
              variant === "dark" ? "text-white" : "text-foreground-inverse"
            )}
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            "w-full px-4 py-3 rounded-lg border resize-none",
            "transition-colors duration-200",
            "focus:outline-none focus:ring-1",
            inputVariants[variant],
            error && "border-red-500 focus:border-red-500 focus:ring-red-500",
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
