"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Monitor, Lightbulb, Speaker, MapPin, Phone, Mail } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FadeInWhenVisible } from "@/components/animations/FadeInWhenVisible";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerContainer";
import { CountUp } from "@/components/animations/CountUp";
import { ContactForm } from "@/components/forms/ContactForm";

const navItems = [
  { label: "Inicio", href: "#" },
  { label: "Tito", href: "#tito" },
  { label: "Delfina", href: "#delfina" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

const equipmentItems = [
  {
    title: "Pantallas LED",
    description: "Pantallas de última generación para visuales inmersivos",
    icon: Monitor,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
  },
  {
    title: "Iluminación Inteligente",
    description: "Sistemas de iluminación profesional controlados por DMX",
    icon: Lightbulb,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    title: "Sonido Line Array",
    description: "Audio de alta fidelidad para cualquier tamaño de evento",
    icon: Speaker,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&q=80",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&q=80",
  "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=400&q=80",
  "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&q=80",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&q=80",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
];

export default function DJPage() {
  return (
    <main className="bg-surface-primary min-h-screen">
      {/* Header */}
      <Header
        variant="dark"
        logo={
          <div className="flex items-center gap-3">
            <span className="font-anton text-xl text-white tracking-wider">TITO SCUTICCHIO</span>
            <span className="font-anton text-xl text-accent-cyan">DJ</span>
          </div>
        }
        navItems={navItems}
        ctaButton={{
          label: "Contactar",
          href: "#contacto",
          variant: "cyan",
        }}
      />

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1571266028243-d220c6a8b0e5?w=1920&q=80"
            alt="DJ Tito Scuticchio"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-surface-primary via-transparent to-surface-primary" />
        </div>

        {/* Hero Content */}
        <Container className="relative z-10 h-full flex items-center">
          <div className="max-w-3xl">
            <FadeInWhenVisible>
              <motion.h1
                className="font-anton text-6xl md:text-8xl lg:text-display-1 text-white leading-none"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                TITO SCUTICCHIO
              </motion.h1>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <h2 className="font-anton text-4xl md:text-5xl text-accent-cyan mt-2">DJ</h2>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.4}>
              <p className="text-lg text-foreground-muted mt-6 max-w-xl">
                Más de 30 años transformando celebraciones en momentos inolvidables.
                La experiencia y el profesionalismo que tu evento merece.
              </p>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.6}>
              <div className="flex gap-4 mt-8">
                <Button variant="cyan" size="lg" leftIcon={<Play className="w-5 h-5" />}>
                  Ver Showreel
                </Button>
                <Button variant="secondary" size="lg">
                  Conocer Más
                </Button>
              </div>
            </FadeInWhenVisible>
          </div>
        </Container>
      </section>

      {/* Tito Section */}
      <Section id="tito" background="card" className="overflow-hidden">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <FadeInWhenVisible variant="slideLeft">
              <div className="relative rounded-xl overflow-hidden aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1598387846419-12b5ff5c4f63?w=800&q=80"
                  alt="Tito Scuticchio"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeInWhenVisible>

            {/* Content */}
            <div>
              <FadeInWhenVisible variant="slideRight">
                <span className="font-geist text-sm text-accent-cyan uppercase tracking-widest">
                  La diferencia entre lo bueno y lo excepcional
                </span>
                <h2 className="font-anton text-4xl md:text-5xl text-white mt-4">
                  Tito Scuticchio
                </h2>
                <div className="space-y-4 mt-6 text-foreground-muted leading-relaxed">
                  <p>
                    Con más de tres décadas de experiencia, Tito Scuticchio se ha convertido en
                    sinónimo de excelencia en el mundo del entretenimiento. Su capacidad única
                    para leer al público y crear la atmósfera perfecta lo distingue como uno
                    de los DJs más solicitados de Buenos Aires.
                  </p>
                  <p>
                    Desde eventos corporativos de alto nivel hasta las celebraciones más
                    exclusivas, Tito aporta profesionalismo, carisma y una selección musical
                    impecable que garantiza el éxito de cualquier evento.
                  </p>
                </div>
              </FadeInWhenVisible>

              {/* Stats */}
              <FadeInWhenVisible delay={0.3}>
                <div className="flex gap-12 mt-8">
                  <div>
                    <div className="font-anton text-4xl md:text-5xl text-accent-cyan">
                      +<CountUp end={30} />
                    </div>
                    <p className="text-foreground-muted text-sm mt-1">Años de experiencia</p>
                  </div>
                  <div>
                    <div className="font-anton text-4xl md:text-5xl text-accent-magenta">
                      +<CountUp end={5000} />
                    </div>
                    <p className="text-foreground-muted text-sm mt-1">Eventos realizados</p>
                  </div>
                </div>
              </FadeInWhenVisible>
            </div>
          </div>
        </Container>
      </Section>

      {/* Delfina Section */}
      <Section id="delfina" background="primary" className="overflow-hidden">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content - Left on desktop */}
            <div className="order-2 lg:order-1">
              <FadeInWhenVisible variant="slideLeft">
                <span className="font-geist text-sm text-accent-magenta uppercase tracking-widest">
                  La garantía, un estilo
                </span>
                <h2 className="font-anton text-4xl md:text-5xl text-white mt-4">
                  Delfina Scuticchio
                </h2>
                <h3 className="font-anton text-2xl text-accent-magenta mt-2">
                  La nueva generación
                </h3>
                <div className="space-y-4 mt-6 text-foreground-muted leading-relaxed">
                  <p>
                    Delfina representa la evolución natural del legado Scuticchio.
                    Con una energía fresca y un conocimiento profundo de las tendencias
                    actuales, combina lo mejor de ambos mundos: la tradición familiar
                    y las nuevas corrientes musicales.
                  </p>
                  <p>
                    Su estilo único y su capacidad para conectar con el público joven
                    la convierten en la opción ideal para eventos que buscan un toque
                    contemporáneo sin perder la elegancia y el profesionalismo característicos
                    de la marca Scuticchio.
                  </p>
                </div>
              </FadeInWhenVisible>

              {/* Stats */}
              <FadeInWhenVisible delay={0.3}>
                <div className="flex gap-12 mt-8">
                  <div>
                    <div className="font-anton text-4xl md:text-5xl text-accent-magenta">
                      +<CountUp end={500} />
                    </div>
                    <p className="text-foreground-muted text-sm mt-1">Eventos realizados</p>
                  </div>
                  <div>
                    <div className="font-anton text-4xl md:text-5xl text-accent-cyan">
                      <CountUp end={100} suffix="%" />
                    </div>
                    <p className="text-foreground-muted text-sm mt-1">Energía</p>
                  </div>
                </div>
              </FadeInWhenVisible>
            </div>

            {/* Image - Right on desktop */}
            <FadeInWhenVisible variant="slideRight" className="order-1 lg:order-2">
              <div className="relative rounded-xl overflow-hidden aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80"
                  alt="Delfina Scuticchio"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeInWhenVisible>
          </div>
        </Container>
      </Section>

      {/* Equipment Section */}
      <Section background="card">
        <Container>
          <SectionHeader
            eyebrow="Equipamiento"
            title="Tecnología de primer nivel"
            description="Contamos con el equipamiento más avanzado del mercado para garantizar la mejor experiencia audiovisual."
            eyebrowColor="text-accent-cyan"
          />

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {equipmentItems.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group relative rounded-xl overflow-hidden bg-surface-primary"
                  >
                    <div className="relative h-48">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-primary to-transparent" />
                    </div>
                    <div className="p-6">
                      <div className="w-12 h-12 rounded-lg bg-accent-cyan/20 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-accent-cyan" />
                      </div>
                      <h3 className="font-anton text-xl text-white">{item.title}</h3>
                      <p className="text-sm text-foreground-muted mt-2">{item.description}</p>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </Section>

      {/* Gallery Section */}
      <Section id="galeria" background="primary">
        <Container>
          <SectionHeader
            title="Galería"
            eyebrowColor="text-accent-magenta"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              >
                <Image
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors" />
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Contact Section */}
      <Section id="contacto" background="card">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <FadeInWhenVisible>
                <span className="font-geist text-sm text-accent-cyan uppercase tracking-widest">
                  Contacto
                </span>
                <h2 className="font-anton text-4xl md:text-5xl text-white mt-4">
                  Hagamos algo increíble juntos
                </h2>
                <p className="text-foreground-muted mt-6 leading-relaxed">
                  ¿Tenés un evento especial en mente? Nos encantaría ser parte de él.
                  Contactanos y conversemos sobre cómo podemos hacer de tu celebración
                  un momento inolvidable.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.2}>
                <div className="space-y-4 mt-8">
                  <div className="flex items-center gap-4 text-foreground-muted">
                    <div className="w-10 h-10 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-accent-cyan" />
                    </div>
                    <span>Crámer 1562, C1426AOH - Buenos Aires</span>
                  </div>
                  <div className="flex items-center gap-4 text-foreground-muted">
                    <div className="w-10 h-10 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-accent-cyan" />
                    </div>
                    <a href="tel:+541145545630" className="hover:text-white transition-colors">
                      +54 (11) 4554-5630
                    </a>
                  </div>
                  <div className="flex items-center gap-4 text-foreground-muted">
                    <div className="w-10 h-10 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-accent-cyan" />
                    </div>
                    <a href="mailto:info@scuticchio.com.ar" className="hover:text-white transition-colors">
                      info@scuticchio.com.ar
                    </a>
                  </div>
                </div>
              </FadeInWhenVisible>
            </div>

            {/* Contact Form */}
            <FadeInWhenVisible variant="slideRight">
              <div className="bg-surface-primary rounded-xl p-6 md:p-8">
                <ContactForm variant="dark" accentColor="cyan" />
              </div>
            </FadeInWhenVisible>
          </div>
        </Container>
      </Section>

      {/* Footer */}
      <Footer
        variant="dark"
        logo={
          <div className="flex items-center gap-3">
            <span className="font-anton text-xl text-white tracking-wider">TITO SCUTICCHIO</span>
            <span className="font-anton text-xl text-accent-cyan">DJ</span>
          </div>
        }
      />
    </main>
  );
}
