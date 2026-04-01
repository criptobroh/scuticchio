"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Phone, Mail, Radio, MessageSquare, Tv, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FadeInWhenVisible } from "@/components/animations/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { ContactForm } from "@/components/forms/ContactForm";

const navItems = [
  { label: "Inicio", href: "#" },
  { label: "Contacto", href: "#contacto" },
];

const platforms = [
  {
    name: "Twitch",
    color: "#9146FF",
    icon: "twitch",
  },
  {
    name: "YouTube",
    color: "#FF0000",
    icon: "youtube",
  },
  {
    name: "LinkedIn Live",
    color: "#0A66C2",
    icon: "linkedin",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1605915968535-7a95bcd68cab?w=600&q=80",
  "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&q=80",
  "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80",
  "https://images.unsplash.com/photo-1609619385002-f40f1df9b7eb?w=600&q=80",
];

const features = [
  {
    title: "Chat en vivo",
    description: "Interacción en tiempo real con tu audiencia",
    icon: MessageSquare,
  },
  {
    title: "Multi-plataforma",
    description: "Transmisión simultánea en múltiples redes",
    icon: Tv,
  },
  {
    title: "Calidad broadcast",
    description: "Audio y video de nivel televisivo",
    icon: Radio,
  },
  {
    title: "Efectos en vivo",
    description: "Titulares, logos animados e iluminación",
    icon: Sparkles,
  },
];

export default function StreamingPage() {
  return (
    <main className="bg-surface-primary min-h-screen">
      {/* Header - Dark with red accent */}
      <Header
        variant="dark"
        logo={
          <div className="flex flex-col">
            <span className="font-anton text-lg text-white tracking-wider leading-tight">
              SCUTICCHIO
            </span>
            <div className="flex items-center gap-1">
              <span className="font-anton text-sm text-accent-cyan">LIVE</span>
              <span className="font-anton text-sm text-accent-magenta">STREAMING</span>
            </div>
          </div>
        }
        navItems={navItems}
        ctaButton={{
          label: "Contactar",
          href: "#contacto",
          variant: "magenta",
        }}
      />

      {/* Hero Section - Dark with gradient */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-red/20 via-surface-primary to-surface-primary" />

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent-magenta/10 rounded-full blur-3xl" />

        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <FadeInWhenVisible>
                <Badge variant="red" className="mb-4">Live Streaming</Badge>
                <h1 className="font-anton text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                  SCUTICCHIO
                  <br />
                  <span className="text-accent-red">LIVE STREAMING</span>
                </h1>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.2}>
                <p className="text-lg text-foreground-muted mt-6 leading-relaxed max-w-xl">
                  Gracias a nuestra tecnología de vanguardia, estamos en condiciones de realizar
                  vía streaming conferencias, congresos, seminarios, presentaciones y más.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.4}>
                <p className="text-foreground-muted mt-4 leading-relaxed max-w-xl">
                  Live Streaming significa alta tecnología en transmisión de audio y video
                  en tiempo real. Ofrecemos calidad de transmisión IP que nada envidia a
                  una emisión de canal de TV.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.6}>
                <div className="flex gap-4 mt-8">
                  <Button variant="magenta" size="lg">
                    Solicitar Cotización
                  </Button>
                  <Button variant="secondary" size="lg">
                    Ver Demo
                  </Button>
                </div>
              </FadeInWhenVisible>
            </div>

            {/* Hero Image */}
            <FadeInWhenVisible variant="slideRight">
              <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl shadow-accent-red/20">
                <Image
                  src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&q=80"
                  alt="Live Streaming Studio"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-primary/50 to-transparent" />

                {/* Live badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-accent-red rounded-full animate-pulse" />
                  <span className="text-white text-sm font-medium bg-black/50 px-2 py-1 rounded">
                    LIVE
                  </span>
                </div>
              </div>
            </FadeInWhenVisible>
          </div>

          {/* Platforms */}
          <FadeInWhenVisible delay={0.8}>
            <div className="flex flex-wrap justify-center gap-4 mt-16">
              {platforms.map((platform) => (
                <motion.div
                  key={platform.name}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="flex items-center gap-3 px-6 py-3 rounded-lg"
                  style={{ backgroundColor: platform.color }}
                >
                  <span className="font-medium text-white">{platform.name}</span>
                </motion.div>
              ))}
            </div>
          </FadeInWhenVisible>
        </Container>
      </section>

      {/* Features Section */}
      <Section background="card" padding="lg">
        <Container>
          <SectionHeader
            eyebrow="Características"
            title="Tecnología de Broadcast"
            description="Todo lo que necesitas para una transmisión profesional"
            eyebrowColor="text-accent-red"
          />

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-surface-primary rounded-xl p-6 text-center"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-accent-red/20 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-accent-red" />
                    </div>
                    <h3 className="font-anton text-lg text-white">{feature.title}</h3>
                    <p className="text-sm text-foreground-muted mt-2">{feature.description}</p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </Section>

      {/* Gallery Section */}
      <Section background="inverse" padding="lg">
        <Container>
          <SectionHeader
            title="Streaming de calidad inigualable"
            align="center"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="relative aspect-video rounded-xl overflow-hidden"
              >
                <Image
                  src={image}
                  alt={`Streaming example ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>

          <FadeInWhenVisible delay={0.3}>
            <p className="text-center text-gray-600 mt-8 max-w-3xl mx-auto leading-relaxed">
              Durante la emisión es posible tener chat online con oyentes, interactuar con
              el orador, titulares, logo animado, iluminación para óptima captura de imagen,
              e infinidad de opciones dignas de una emisión televisiva profesional.
            </p>
          </FadeInWhenVisible>
        </Container>
      </Section>

      {/* Contact Section - Dark with red accent */}
      <Section id="contacto" background="primary" padding="lg" className="relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent-red/10 to-transparent" />

        <Container className="relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <FadeInWhenVisible>
              <h2 className="font-anton text-3xl md:text-4xl text-white">CONTACTO</h2>
              <p className="text-foreground-muted mt-4">
                ¿Listo para llevar tu evento al siguiente nivel? Contáctanos.
              </p>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <div className="bg-surface-card rounded-xl p-6 md:p-8 mt-8">
                <ContactForm variant="dark" accentColor="magenta" />
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.4}>
              <div className="flex flex-wrap justify-center gap-8 mt-12 text-foreground-muted">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent-red" />
                  <span>Crámer 1562</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>C1426AOH - Buenos Aires</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent-red" />
                  <a href="tel:+541145545630" className="hover:text-white transition-colors">
                    +54 (11) 4554-5630
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent-red" />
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
        <div className="absolute inset-0 bg-surface-primary/50" />
      </section>

      {/* Footer */}
      <Footer
        variant="dark"
        logo={
          <div className="flex flex-col">
            <span className="font-anton text-lg text-white tracking-wider leading-tight">
              SCUTICCHIO
            </span>
            <div className="flex items-center gap-1">
              <span className="font-anton text-sm text-accent-cyan">LIVE</span>
              <span className="font-anton text-sm text-accent-magenta">STREAMING</span>
            </div>
          </div>
        }
      />
    </main>
  );
}
