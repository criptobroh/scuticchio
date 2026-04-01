"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, MapPin, Phone, Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeInWhenVisible } from "@/components/animations/FadeInWhenVisible";
import { ContactForm } from "@/components/forms/ContactForm";

const navItems = [
  { label: "Inicio", href: "#" },
  { label: "Contacto", href: "#contacto" },
];

export default function InConcertPage() {
  return (
    <main className="bg-accent-lime min-h-screen">
      {/* Header */}
      <Header
        variant="lime"
        logo={
          <div className="flex flex-col">
            <span className="font-anton text-lg text-surface-primary tracking-wider leading-tight">
              TITO SCUTICCHIO
            </span>
            <span className="font-anton text-sm text-surface-primary/70">IN CONCERT</span>
          </div>
        }
        navItems={navItems}
        showSocials={true}
      />

      {/* Hero Section with Video */}
      <section className="relative h-[70vh] min-h-[500px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1920&q=80"
            alt="Tito Scuticchio In Concert"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 rounded-full bg-white/30"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop",
              }}
            />
            {/* Button */}
            <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-2xl">
              <Play className="w-10 h-10 md:w-12 md:h-12 text-surface-primary ml-2" fill="currentColor" />
            </div>
          </motion.button>
        </div>
      </section>

      {/* About Section - Lime Background */}
      <Section background="transparent" className="bg-accent-lime" padding="lg">
        <Container>
          <FadeInWhenVisible>
            <div className="max-w-3xl">
              <h2 className="font-anton text-3xl md:text-4xl text-surface-primary">
                Tito Scuticchio In Concert
              </h2>
              <div className="space-y-4 mt-6 text-surface-primary/80 leading-relaxed text-lg">
                <p>
                  Tito Scuticchio In Concert es un show en vivo muy cuidado y exclusivo en el que
                  Tito, acompañado de músicos, toca durante 45 minutos lo mejor de los {"'"}80 y {"'"}90
                  con vinilos y remix propios inéditos.
                </p>
                <p>
                  Una aparición estelar en la noche, no importa cual sea el evento o el lugar.
                  También hay temas nuevos además de clásicos con el inconfundible sello de Tito,
                  ése que siempre lo distinguió: la capacidad de transformar cualquier celebración
                  en un momento inolvidable.
                </p>
              </div>
            </div>
          </FadeInWhenVisible>
        </Container>
      </Section>

      {/* Contact Section - Dark Background */}
      <Section id="contacto" background="primary" padding="lg">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <FadeInWhenVisible>
              <h2 className="font-anton text-3xl md:text-4xl text-white">CONTACTO</h2>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <div className="mt-8">
                <ContactForm variant="dark" accentColor="lime" />
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.4}>
              <div className="flex flex-wrap justify-center gap-8 mt-12 text-foreground-muted">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent-lime" />
                  <span>Crámer 1562</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>C1426AOH - Buenos Aires</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent-lime" />
                  <a href="tel:+541145545630" className="hover:text-white transition-colors">
                    +54 (11) 4554-5630
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent-lime" />
                  <a href="mailto:info@scuticchio.com.ar" className="hover:text-white transition-colors">
                    info@scuticchio.com.ar
                  </a>
                </div>
              </div>
            </FadeInWhenVisible>
          </div>
        </Container>
      </Section>

      {/* Map Section */}
      <section className="relative h-[300px]">
        <Image
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&q=80"
          alt="Buenos Aires Map"
          fill
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-accent-lime/20" />
      </section>

      {/* Simple Footer */}
      <div className="bg-accent-lime py-6">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-anton text-lg text-surface-primary">TITO SCUTICCHIO</span>
              <span className="font-anton text-sm text-surface-primary/70">IN CONCERT</span>
            </div>
            <p className="text-sm text-surface-primary/60">
              © {new Date().getFullYear()} Scuticchio. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-surface-primary/10 flex items-center justify-center hover:bg-surface-primary/20 transition-colors"
              >
                <FacebookIcon className="w-4 h-4 text-surface-primary" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-surface-primary/10 flex items-center justify-center hover:bg-surface-primary/20 transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-surface-primary" />
              </a>
            </div>
          </div>
        </Container>
      </div>
    </main>
  );
}
