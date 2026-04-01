"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Monitor,
  Languages,
  Camera,
  MapPin,
  Phone,
  Mail,
  Check
} from "lucide-react";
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
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

const mainServices = [
  {
    title: "Pantallas LED",
    description: "Pantallas de LED Pitch 4 de alta resolución para presentaciones impactantes",
    icon: Monitor,
    color: "bg-accent-blue",
  },
  {
    title: "Traducción Simultánea",
    description: "Sistema Taiden infrarrojo, el mismo utilizado por la ONU en sus conferencias",
    icon: Languages,
    color: "bg-accent-orange",
  },
  {
    title: "Cámaras Robotizadas",
    description: "Cámaras CCTV Full HD-SDI para cobertura profesional de eventos",
    icon: Camera,
    color: "bg-accent-blue",
  },
];

const allServices = [
  "Pantallas de LED Pitch 4",
  "Proyectores DLP-3LCD",
  "Sistema delegado para conferencias",
  "Traducción simultánea infrarroja",
  "Votación interactiva wireless",
  "Tecnología IT",
  "Sonido Line Array",
  "Cámaras CCTV Full HD-SDI",
  "Smart LED 3D TV 50\"",
  "Video y audio para conferencias",
  "Alquiler de computadoras y tablets",
  "Staging profesional",
  "Intérpretes profesionales",
  "Asistentes y auxiliares de salón",
];

const trustLogos = [
  { name: "AVIXA", abbr: "AVIXA" },
  { name: "Buenos Aires Convention & Visitors Bureau", abbr: "BACVB" },
  { name: "AOCA", abbr: "AOCA" },
];

export default function ConventionPage() {
  return (
    <main className="bg-surface-inverse min-h-screen">
      {/* Header */}
      <Header
        variant="light"
        logo={
          <div className="flex items-center gap-2">
            <span className="font-anton text-lg text-foreground-inverse tracking-wider">SCUTICCHIO</span>
            <span className="font-anton text-sm text-accent-orange">CONVENTION</span>
            <span className="font-anton text-sm text-accent-blue">SUPPORT</span>
          </div>
        }
        navItems={navItems}
        ctaButton={{
          label: "Solicitar Cotización",
          href: "#contacto",
          variant: "blue",
        }}
      />

      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1920&q=80"
            alt="Convention Center"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80" />
        </div>

        {/* Hero Content */}
        <Container className="relative z-10 h-full flex items-center">
          <div className="max-w-2xl">
            <FadeInWhenVisible>
              <h1 className="font-anton text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                BRINDAMOS SOLUCIONES AUDIOVISUALES
              </h1>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.2}>
              <p className="text-lg text-white/80 mt-6 leading-relaxed">
                Soluciones integrales de comunicación audiovisual para congresos,
                conferencias, eventos corporativos y todo tipo de reuniones empresariales.
              </p>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.4}>
              <div className="flex gap-4 mt-8">
                <Button variant="blue" size="lg">
                  Ver Servicios
                </Button>
                <Button variant="secondary" size="lg">
                  Contactar
                </Button>
              </div>
            </FadeInWhenVisible>
          </div>
        </Container>
      </section>

      {/* About Section */}
      <Section id="nosotros" background="inverse" padding="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <FadeInWhenVisible>
                <span className="font-geist text-sm text-accent-blue uppercase tracking-widest">
                  Sobre Nosotros
                </span>
                <h2 className="font-anton text-3xl md:text-4xl text-foreground-inverse mt-4">
                  Experiencia que marca la diferencia
                </h2>
                <p className="text-gray-600 mt-6 leading-relaxed">
                  Con más de tres décadas de experiencia en el mercado argentino,
                  nos hemos consolidado como líderes en soluciones audiovisuales
                  para eventos corporativos. Nuestro equipo de profesionales
                  garantiza el éxito de cada proyecto.
                </p>
              </FadeInWhenVisible>
            </div>

            {/* Stats */}
            <FadeInWhenVisible variant="slideRight">
              <div className="flex gap-12">
                <div className="text-center">
                  <div className="font-anton text-5xl md:text-6xl text-accent-blue">
                    +<CountUp end={30} />
                  </div>
                  <p className="text-gray-500 text-sm mt-2">Años de experiencia</p>
                </div>
                <div className="text-center">
                  <div className="font-anton text-5xl md:text-6xl text-accent-orange">
                    +<CountUp end={2000} />
                  </div>
                  <p className="text-gray-500 text-sm mt-2">Eventos realizados</p>
                </div>
              </div>
            </FadeInWhenVisible>
          </div>
        </Container>
      </Section>

      {/* Services Grid */}
      <Section id="servicios" background="transparent" className="bg-gray-50" padding="lg">
        <Container>
          <SectionHeader
            eyebrow="Servicios"
            title="Soluciones Integrales"
            description="Ofrecemos una amplia gama de servicios audiovisuales para cubrir todas las necesidades de su evento."
            eyebrowColor="text-accent-blue"
          />

          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {mainServices.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-6`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-anton text-xl text-foreground-inverse">{service.title}</h3>
                    <p className="text-gray-600 mt-3 text-sm leading-relaxed">{service.description}</p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </Section>

      {/* Feature Section */}
      <Section background="inverse" padding="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <FadeInWhenVisible variant="slideLeft">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1560439514-4e9645039924?w=800&q=80"
                  alt="Diseño de eventos"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeInWhenVisible>

            {/* Content */}
            <div>
              <FadeInWhenVisible variant="slideRight">
                <span className="font-geist text-sm text-accent-orange uppercase tracking-widest">
                  Diseño de Eventos
                </span>
                <h2 className="font-anton text-3xl md:text-4xl text-foreground-inverse mt-4">
                  Cada detalle cuenta
                </h2>
                <p className="text-gray-600 mt-6 leading-relaxed">
                  Nuestro equipo de diseño trabaja en conjunto con usted para crear
                  experiencias visuales únicas que comuniquen efectivamente su mensaje.
                </p>
                <ul className="space-y-3 mt-6">
                  {[
                    "Diseño de escenografía personalizada",
                    "Integración de tecnología audiovisual",
                    "Iluminación arquitectónica",
                    "Señalización digital",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-600">
                      <div className="w-5 h-5 rounded-full bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-accent-blue" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeInWhenVisible>
            </div>
          </div>
        </Container>
      </Section>

      {/* All Services List */}
      <Section background="transparent" className="bg-gray-100" padding="lg">
        <Container>
          <SectionHeader
            eyebrow="Catálogo Completo"
            title="Todos Nuestros Servicios"
            eyebrowColor="text-accent-orange"
          />

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-4 max-w-4xl mx-auto">
            {allServices.map((service, index) => (
              <FadeInWhenVisible key={service} delay={index * 0.05}>
                <div className="flex items-center gap-3 py-2">
                  <div className="w-2 h-2 rounded-full bg-accent-blue flex-shrink-0" />
                  <span className="text-gray-700">{service}</span>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </Container>
      </Section>

      {/* Contact Section */}
      <Section id="contacto" background="inverse" padding="lg">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <FadeInWhenVisible>
                <span className="font-geist text-sm text-accent-blue uppercase tracking-widest">
                  Contacto
                </span>
                <h2 className="font-anton text-3xl md:text-4xl text-foreground-inverse mt-4">
                  Solicite su cotización
                </h2>
                <p className="text-gray-600 mt-6 leading-relaxed">
                  Cuéntenos sobre su próximo evento y le enviaremos una propuesta
                  personalizada adaptada a sus necesidades.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.2}>
                <div className="space-y-4 mt-8">
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-accent-blue" />
                    </div>
                    <span>Crámer 1562, C1426AOH - Buenos Aires</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-accent-blue" />
                    </div>
                    <a href="tel:+541145545630" className="hover:text-accent-blue transition-colors">
                      +54 (11) 4554-5630
                    </a>
                  </div>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-accent-blue" />
                    </div>
                    <a href="mailto:info@scuticchio.com.ar" className="hover:text-accent-blue transition-colors">
                      info@scuticchio.com.ar
                    </a>
                  </div>
                </div>
              </FadeInWhenVisible>
            </div>

            {/* Contact Form */}
            <FadeInWhenVisible variant="slideRight">
              <div className="bg-gray-50 rounded-xl p-6 md:p-8">
                <ContactForm variant="light" accentColor="blue" />
              </div>
            </FadeInWhenVisible>
          </div>
        </Container>
      </Section>

      {/* Trust Section */}
      <Section background="transparent" className="bg-gray-50" padding="md">
        <Container>
          <div className="text-center">
            <p className="text-sm text-gray-500 font-medium tracking-wider uppercase">
              Miembros de
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 mt-6">
              {trustLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="flex items-center justify-center"
                  title={logo.name}
                >
                  <span className="font-anton text-2xl text-gray-400">{logo.abbr}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Footer */}
      <Footer
        variant="light"
        logo={
          <div className="flex items-center gap-2">
            <span className="font-anton text-lg text-foreground-inverse tracking-wider">SCUTICCHIO</span>
            <span className="font-anton text-sm text-accent-orange">CONVENTION</span>
            <span className="font-anton text-sm text-accent-blue">SUPPORT</span>
          </div>
        }
      />
    </main>
  );
}
