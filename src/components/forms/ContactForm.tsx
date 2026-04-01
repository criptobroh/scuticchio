"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { Send, CheckCircle } from "lucide-react";

interface ContactFormProps {
  variant?: "dark" | "light";
  accentColor?: "primary" | "cyan" | "blue" | "magenta" | "lime";
  className?: string;
}

export function ContactForm({
  variant = "dark",
  accentColor = "primary",
  className,
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const buttonVariants: Record<string, "primary" | "cyan" | "blue" | "magenta" | "lime"> = {
    primary: "primary",
    cyan: "cyan",
    blue: "blue",
    magenta: "magenta",
    lime: "lime",
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          "flex flex-col items-center justify-center py-12 text-center",
          className
        )}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
        >
          <CheckCircle
            className={cn(
              "w-16 h-16 mb-4",
              accentColor === "cyan" && "text-accent-cyan",
              accentColor === "blue" && "text-accent-blue",
              accentColor === "magenta" && "text-accent-magenta",
              accentColor === "lime" && "text-accent-lime",
              accentColor === "primary" && "text-accent-primary"
            )}
          />
        </motion.div>
        <h3
          className={cn(
            "font-anton text-2xl mb-2",
            variant === "dark" ? "text-white" : "text-foreground-inverse"
          )}
        >
          Mensaje Enviado
        </h3>
        <p
          className={cn(
            "text-sm",
            variant === "dark" ? "text-foreground-muted" : "text-gray-500"
          )}
        >
          Nos pondremos en contacto contigo pronto.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)}>
      <Input
        name="name"
        placeholder="Nombre completo"
        variant={variant}
        required
      />
      <Input
        name="email"
        type="email"
        placeholder="Email"
        variant={variant}
        required
      />
      <Input
        name="phone"
        type="tel"
        placeholder="Teléfono (opcional)"
        variant={variant}
      />
      <Textarea
        name="message"
        placeholder="Tu mensaje..."
        variant={variant}
        rows={4}
        required
      />
      <div className="flex justify-end">
        <Button
          type="submit"
          variant={buttonVariants[accentColor]}
          isLoading={isSubmitting}
          rightIcon={!isSubmitting ? <Send className="w-4 h-4" /> : undefined}
        >
          {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
        </Button>
      </div>
    </form>
  );
}
