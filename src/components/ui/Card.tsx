"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { forwardRef, ReactNode } from "react";

type CardVariant = "default" | "gradient" | "glass" | "outline";
type CardAccent = "primary" | "cyan" | "magenta" | "blue" | "orange" | "lime";

interface CardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  variant?: CardVariant;
  accent?: CardAccent;
  hover?: boolean;
  children: ReactNode;
}

const accentGradients: Record<CardAccent, string> = {
  primary: "from-accent-primary/20 to-surface-primary border-accent-primary/30",
  cyan: "from-accent-cyan/20 to-surface-primary border-accent-cyan/30",
  magenta: "from-accent-magenta/20 to-surface-primary border-accent-magenta/30",
  blue: "from-accent-blue/20 to-surface-primary border-accent-blue/30",
  orange: "from-accent-orange/20 to-surface-primary border-accent-orange/30",
  lime: "from-accent-lime/20 to-surface-primary border-accent-lime/30",
};

const variantStyles: Record<CardVariant, string> = {
  default: "bg-surface-card",
  gradient: "bg-gradient-to-b border",
  glass: "bg-white/5 backdrop-blur-md border border-white/10",
  outline: "bg-transparent border border-white/20",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "default",
      accent = "primary",
      hover = false,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const isGradient = variant === "gradient";

    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { scale: 1.02, y: -5 } : undefined}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={cn(
          "rounded-xl p-6 md:p-8",
          variantStyles[variant],
          isGradient && accentGradients[accent],
          hover && "cursor-pointer",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

// Card subcomponents
export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("mb-4", className)}>{children}</div>;
}

export function CardTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3 className={cn("font-anton text-2xl text-white", className)}>
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-foreground-muted text-sm leading-relaxed", className)}>
      {children}
    </p>
  );
}

export function CardContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(className)}>{children}</div>;
}

export function CardFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("mt-6", className)}>{children}</div>;
}
