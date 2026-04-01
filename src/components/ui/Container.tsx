"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide" | "full";
}

const sizeStyles = {
  default: "max-w-[1440px]",
  narrow: "max-w-4xl",
  wide: "max-w-7xl",
  full: "max-w-full",
};

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full mx-auto px-4 sm:px-6 lg:px-16",
        sizeStyles[size],
        className
      )}
    >
      {children}
    </div>
  );
}
