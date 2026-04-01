"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import {
  staggerContainer,
  staggerContainerFast,
  staggerContainerSlow,
  staggerItem,
  viewportSettings,
} from "@/lib/animations";

type StaggerSpeed = "fast" | "normal" | "slow";

interface StaggerContainerProps {
  children: ReactNode;
  speed?: StaggerSpeed;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  animateOnMount?: boolean;
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

const containerVariants = {
  fast: staggerContainerFast,
  normal: staggerContainer,
  slow: staggerContainerSlow,
};

export function StaggerContainer({
  children,
  speed = "normal",
  className,
  as = "div",
  animateOnMount = false,
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionComponent = motion[as as keyof typeof motion] as typeof motion.div;

  if (shouldReduceMotion) {
    const Component = as;
    return <Component className={className}>{children}</Component>;
  }

  // Use animate for above-the-fold content, whileInView for scroll animations
  const animationProps = animateOnMount
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: viewportSettings };

  return (
    <MotionComponent
      {...animationProps}
      variants={containerVariants[speed]}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}
