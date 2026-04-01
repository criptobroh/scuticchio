"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { ReactNode } from "react";
import {
  fadeUp,
  fadeIn,
  scaleIn,
  slideFromLeft,
  slideFromRight,
  viewportSettings,
  reducedMotionVariants,
} from "@/lib/animations";

type AnimationVariant = "fadeUp" | "fadeIn" | "scaleIn" | "slideLeft" | "slideRight";

interface FadeInWhenVisibleProps {
  children: ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  animateOnMount?: boolean;
}

const variants: Record<AnimationVariant, Variants> = {
  fadeUp,
  fadeIn,
  scaleIn,
  slideLeft: slideFromLeft,
  slideRight: slideFromRight,
};

export function FadeInWhenVisible({
  children,
  variant = "fadeUp",
  delay = 0,
  duration = 0.5,
  className,
  once = true,
  animateOnMount = false,
}: FadeInWhenVisibleProps) {
  const shouldReduceMotion = useReducedMotion();

  const selectedVariants = shouldReduceMotion
    ? reducedMotionVariants
    : variants[variant];

  // Use animate for above-the-fold content, whileInView for scroll animations
  const animationProps = animateOnMount
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { ...viewportSettings, once } };

  return (
    <motion.div
      {...animationProps}
      variants={selectedVariants}
      transition={{ delay, duration }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
