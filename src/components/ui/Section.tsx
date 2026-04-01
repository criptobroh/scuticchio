"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeUp, viewportSettings } from "@/lib/animations";

type SectionBackground = "primary" | "card" | "inverse" | "transparent";
type SectionPadding = "none" | "sm" | "md" | "lg";

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: SectionBackground;
  padding?: SectionPadding;
  id?: string;
  animate?: boolean;
}

const backgroundStyles: Record<SectionBackground, string> = {
  primary: "bg-surface-primary",
  card: "bg-surface-card",
  inverse: "bg-surface-inverse text-foreground-inverse",
  transparent: "bg-transparent",
};

const paddingStyles: Record<SectionPadding, string> = {
  none: "",
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-24 md:py-32 lg:py-3xl",
};

export function Section({
  children,
  className,
  background = "primary",
  padding = "lg",
  id,
  animate = true,
}: SectionProps) {
  const Wrapper = animate ? motion.section : "section";

  return (
    <Wrapper
      id={id}
      initial={animate ? "hidden" : undefined}
      whileInView={animate ? "visible" : undefined}
      viewport={animate ? viewportSettings : undefined}
      variants={animate ? fadeUp : undefined}
      className={cn(
        backgroundStyles[background],
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </Wrapper>
  );
}

// Section Header Component
interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  eyebrowColor?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  eyebrowColor = "text-accent-primary",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "font-geist text-sm uppercase tracking-widest mb-4 block",
            eyebrowColor
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="font-anton text-3xl md:text-4xl lg:text-h1">{title}</h2>
      {description && (
        <p className="mt-4 text-foreground-muted max-w-2xl mx-auto text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2 className={cn("font-anton text-3xl md:text-4xl lg:text-h1", className)}>
      {children}
    </h2>
  );
}

export function SectionDescription({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mt-4 text-foreground-muted max-w-2xl text-lg leading-relaxed",
        className
      )}
    >
      {children}
    </p>
  );
}
