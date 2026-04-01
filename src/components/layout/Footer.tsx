"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { Container } from "@/components/ui/Container";

type FooterVariant = "dark" | "light";

interface FooterProps {
  variant?: FooterVariant;
  logo: React.ReactNode;
  showContact?: boolean;
  showLinks?: boolean;
  className?: string;
}

const variantStyles: Record<FooterVariant, string> = {
  dark: "bg-surface-card text-white",
  light: "bg-surface-inverse text-foreground-inverse border-t border-gray-200",
};

export function Footer({
  variant = "dark",
  logo,
  showContact = true,
  showLinks = true,
  className,
}: FooterProps) {
  const isDark = variant === "dark";

  return (
    <footer className={cn(variantStyles[variant], className)}>
      {/* Main Footer Content */}
      <div className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Logo & Description */}
            <div className="lg:col-span-2">
              <div className="mb-4">{logo}</div>
              <p
                className={cn(
                  "text-sm leading-relaxed max-w-md",
                  isDark ? "text-foreground-muted" : "text-gray-500"
                )}
              >
                Más de 30 años brindando entretenimiento audiovisual de primer
                nivel en Buenos Aires. Profesionalismo, tecnología y pasión en
                cada evento.
              </p>
            </div>

            {/* Contact Info */}
            {showContact && (
              <div>
                <h4
                  className={cn(
                    "font-medium text-sm uppercase tracking-wider mb-4",
                    isDark ? "text-foreground-muted" : "text-gray-500"
                  )}
                >
                  Contacto
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className={cn(
                        "w-4 h-4 mt-0.5",
                        isDark ? "text-foreground-muted" : "text-gray-400"
                      )}
                    />
                    <span className="text-sm">
                      Crámer 1562, C1426AOH
                      <br />
                      Buenos Aires, Argentina
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone
                      className={cn(
                        "w-4 h-4",
                        isDark ? "text-foreground-muted" : "text-gray-400"
                      )}
                    />
                    <a
                      href="tel:+541145545630"
                      className="text-sm hover:text-accent-primary transition-colors"
                    >
                      +54 (11) 4554-5630
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail
                      className={cn(
                        "w-4 h-4",
                        isDark ? "text-foreground-muted" : "text-gray-400"
                      )}
                    />
                    <a
                      href="mailto:info@scuticchio.com.ar"
                      className="text-sm hover:text-accent-primary transition-colors"
                    >
                      info@scuticchio.com.ar
                    </a>
                  </li>
                </ul>
              </div>
            )}

            {/* Links */}
            {showLinks && (
              <div>
                <h4
                  className={cn(
                    "font-medium text-sm uppercase tracking-wider mb-4",
                    isDark ? "text-foreground-muted" : "text-gray-500"
                  )}
                >
                  Servicios
                </h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/dj"
                      className="text-sm hover:text-accent-primary transition-colors"
                    >
                      DJ Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/in-concert"
                      className="text-sm hover:text-accent-primary transition-colors"
                    >
                      In Concert
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/convention"
                      className="text-sm hover:text-accent-primary transition-colors"
                    >
                      Convention Support
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/streaming"
                      className="text-sm hover:text-accent-primary transition-colors"
                    >
                      Live Streaming
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div
        className={cn(
          "border-t py-6",
          isDark ? "border-border-subtle" : "border-gray-200"
        )}
      >
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p
              className={cn(
                "text-xs",
                isDark ? "text-foreground-muted" : "text-gray-500"
              )}
            >
              © {new Date().getFullYear()} Scuticchio. Todos los derechos
              reservados.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                  isDark
                    ? "bg-white/10 hover:bg-white/20"
                    : "bg-gray-100 hover:bg-gray-200"
                )}
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
                  isDark
                    ? "bg-white/10 hover:bg-white/20"
                    : "bg-gray-100 hover:bg-gray-200"
                )}
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
