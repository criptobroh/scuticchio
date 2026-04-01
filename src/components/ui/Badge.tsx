"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type BadgeVariant = "default" | "primary" | "cyan" | "magenta" | "blue" | "orange" | "lime" | "red" | "outline";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-surface-card text-white",
  primary: "bg-accent-primary/20 text-accent-primary border border-accent-primary/30",
  cyan: "bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/30",
  magenta: "bg-accent-magenta/20 text-accent-magenta border border-accent-magenta/30",
  blue: "bg-accent-blue/20 text-accent-blue border border-accent-blue/30",
  orange: "bg-accent-orange/20 text-accent-orange border border-accent-orange/30",
  lime: "bg-accent-lime/20 text-accent-lime border border-accent-lime/30",
  red: "bg-accent-red/20 text-accent-red border border-accent-red/30",
  outline: "bg-transparent border border-white/30 text-white",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
