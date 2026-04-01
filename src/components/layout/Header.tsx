"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type HeaderVariant = "dark" | "light" | "cyan" | "lime" | "red" | "transparent";

interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  variant?: HeaderVariant;
  logo: React.ReactNode;
  navItems?: NavItem[];
  ctaButton?: {
    label: string;
    href: string;
    variant?: "primary" | "cyan" | "blue" | "magenta";
  };
  showSocials?: boolean;
  className?: string;
}

const variantStyles: Record<HeaderVariant, string> = {
  dark: "bg-surface-primary border-b border-border-subtle",
  light: "bg-surface-inverse border-b border-gray-200",
  cyan: "bg-accent-cyan",
  lime: "bg-accent-lime",
  red: "bg-accent-red",
  transparent: "bg-transparent",
};

const textColorStyles: Record<HeaderVariant, string> = {
  dark: "text-white",
  light: "text-foreground-inverse",
  cyan: "text-surface-primary",
  lime: "text-surface-primary",
  red: "text-white",
  transparent: "text-white",
};

export function Header({
  variant = "dark",
  logo,
  navItems = [],
  ctaButton,
  showSocials = true,
  className,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const textColor = textColorStyles[variant];

  return (
    <header className={cn("h-20 relative z-50", variantStyles[variant], className)}>
      <Container className="h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          {logo}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-opacity hover:opacity-70",
                textColor,
                variant === "light" ? "opacity-70 hover:opacity-100" : "opacity-80 hover:opacity-100"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side: Socials + CTA */}
        <div className="hidden md:flex items-center gap-4">
          {showSocials && (
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-9 h-9 rounded-full border flex items-center justify-center transition-colors",
                  variant === "light"
                    ? "border-gray-300 hover:bg-gray-100"
                    : "border-white/30 hover:bg-white/10"
                )}
              >
                <FacebookIcon className={cn("w-4 h-4", textColor)} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-9 h-9 rounded-full border flex items-center justify-center transition-colors",
                  variant === "light"
                    ? "border-gray-300 hover:bg-gray-100"
                    : "border-white/30 hover:bg-white/10"
                )}
              >
                <InstagramIcon className={cn("w-4 h-4", textColor)} />
              </a>
            </div>
          )}

          {ctaButton && (
            <Button
              variant={ctaButton.variant || "primary"}
              size="sm"
              onClick={() => {
                const element = document.querySelector(ctaButton.href);
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {ctaButton.label}
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {isMobileMenuOpen ? (
            <X className={cn("w-6 h-6", textColor)} />
          ) : (
            <Menu className={cn("w-6 h-6", textColor)} />
          )}
        </button>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "absolute top-full left-0 right-0 md:hidden",
              variant === "light" ? "bg-surface-inverse" : "bg-surface-primary",
              "border-b border-border-subtle shadow-lg"
            )}
          >
            <Container className="py-6">
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-base font-medium py-2",
                      variant === "light" ? "text-foreground-inverse" : "text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                {ctaButton && (
                  <Button
                    variant={ctaButton.variant || "primary"}
                    className="mt-4 w-full"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      const element = document.querySelector(ctaButton.href);
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {ctaButton.label}
                  </Button>
                )}
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
