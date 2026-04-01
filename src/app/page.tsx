"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin, Music, Mic2, Building2, Video } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { Container } from "@/components/ui/Container";
import { FadeInWhenVisible } from "@/components/animations/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";

const businessUnits = [
  {
    id: "dj",
    title: "TITO SCUTICCHIO",
    subtitle: "DJ",
    description:
      "Más de 30 años de experiencia en eventos de alta gama. La garantía de una fiesta inolvidable.",
    href: "/dj",
    gradient: "from-accent-cyan/30 to-surface-primary",
    borderColor: "border-accent-cyan/40",
    accentColor: "text-accent-cyan",
    icon: Music,
  },
  {
    id: "concert",
    title: "TITO SCUTICCHIO",
    subtitle: "IN CONCERT",
    description:
      "Show en vivo con músicos. Lo mejor de los '80 y '90 con vinilos y remix propios inéditos.",
    href: "/in-concert",
    gradient: "from-accent-lime/30 to-surface-primary",
    borderColor: "border-accent-lime/40",
    accentColor: "text-accent-lime",
    icon: Mic2,
  },
  {
    id: "convention",
    title: "SCUTICCHIO",
    subtitle: "CONVENTION SUPPORT",
    description:
      "Soluciones audiovisuales integrales para eventos corporativos, congresos y convenciones.",
    href: "/convention",
    gradient: "from-accent-blue/30 via-accent-orange/20 to-surface-primary",
    borderColor: "border-accent-blue/40",
    accentColor: "text-accent-blue",
    icon: Building2,
  },
  {
    id: "streaming",
    title: "SCUTICCHIO",
    subtitle: "LIVE STREAMING",
    description:
      "Transmisiones en vivo profesionales con la mejor tecnología para llevar tu evento a cualquier parte del mundo.",
    href: "/streaming",
    gradient: "from-accent-magenta/30 to-surface-primary",
    borderColor: "border-accent-magenta/40",
    accentColor: "text-accent-magenta",
    icon: Video,
  },
];

export default function PortalPage() {
  return (
    <main className="min-h-screen bg-surface-primary relative overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-radial from-surface-primary/50 via-surface-primary/90 to-surface-primary" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Main content */}
        <div className="flex-1 flex items-center justify-center py-12 md:py-16">
          <Container className="flex flex-col items-center gap-12 md:gap-16">
            {/* Logo */}
            <FadeInWhenVisible variant="scaleIn" animateOnMount={true}>
              <motion.h1
                className="font-anton text-5xl md:text-6xl lg:text-7xl text-white tracking-widest text-center"
                animate={{
                  filter: [
                    "drop-shadow(0 0 20px rgba(168, 85, 247, 0.3))",
                    "drop-shadow(0 0 40px rgba(168, 85, 247, 0.5))",
                    "drop-shadow(0 0 20px rgba(168, 85, 247, 0.3))",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
              >
                SCUTICCHIO
              </motion.h1>
            </FadeInWhenVisible>

            {/* Business Units Grid */}
            <StaggerContainer
              speed="normal"
              animateOnMount={true}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl"
            >
              {businessUnits.map((unit) => {
                const Icon = unit.icon;
                return (
                  <StaggerItem key={unit.id}>
                    <Link href={unit.href}>
                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.3 }}
                        className={`
                          relative overflow-hidden rounded-xl p-6 md:p-8 h-full
                          bg-gradient-to-b ${unit.gradient}
                          border ${unit.borderColor}
                          cursor-pointer group
                        `}
                      >
                        {/* Icon */}
                        <div
                          className={`
                            w-12 h-12 rounded-lg flex items-center justify-center mb-4
                            bg-white/10 backdrop-blur-sm
                          `}
                        >
                          <Icon className={`w-6 h-6 ${unit.accentColor}`} />
                        </div>

                        {/* Title */}
                        <h2 className="font-anton text-xl md:text-2xl text-white mb-1">
                          {unit.title}
                        </h2>
                        <h3 className={`font-anton text-lg md:text-xl ${unit.accentColor} mb-3`}>
                          {unit.subtitle}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-foreground-muted leading-relaxed">
                          {unit.description}
                        </p>

                        {/* Hover indicator */}
                        <motion.div
                          className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity"
                          initial={{ x: -10 }}
                          whileHover={{ x: 0 }}
                        >
                          <span className={`text-sm font-medium ${unit.accentColor}`}>
                            Ver más →
                          </span>
                        </motion.div>
                      </motion.div>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Contact Info */}
            <FadeInWhenVisible delay={0.4} animateOnMount={true}>
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground-muted">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Crámer 1562, Buenos Aires</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <a href="tel:+541145545630" className="hover:text-white transition-colors">
                      +54 (11) 4554-5630
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <a
                      href="mailto:info@scuticchio.com.ar"
                      className="hover:text-white transition-colors"
                    >
                      info@scuticchio.com.ar
                    </a>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-4 mt-2">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <FacebookIcon className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <InstagramIcon className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
            </FadeInWhenVisible>
          </Container>
        </div>

        {/* Footer */}
        <div className="border-t border-border-subtle py-6">
          <Container>
            <p className="text-center text-xs text-foreground-muted">
              © {new Date().getFullYear()} Scuticchio. Todos los derechos reservados.
            </p>
          </Container>
        </div>
      </div>
    </main>
  );
}
