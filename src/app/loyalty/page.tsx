"use client";

import Link from "next/link";
import { Crown, Sparkles, ShieldCheck, Heart, Award, ArrowRight, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Button, Card, Container, Section } from "@/components/ui";

export default function LoyaltyPage() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const benefits = [
    {
      icon: Crown,
      title: isEs ? "Reconocimiento VIP Preferencial" : "Preferential VIP Recognition",
      description: isEs
        ? "Atención dedicada por parte de nuestro equipo de concierge en cada estancia."
        : "Dedicated host and priority concierge attention on every stay across Costa Rica.",
    },
    {
      icon: Sparkles,
      title: isEs ? "Experiencias de Curaduría Privada" : "Curated Bespoke Experiences",
      description: isEs
        ? "Acceso a experiencias privadas no disponibles en el catálogo público."
        : "Access to private in-villa culinary and aviation experiences reserved for members.",
    },
    {
      icon: ShieldCheck,
      title: isEs ? "Flexibilidad y Tarifas Directas" : "Direct Rates & Privilege Flexibility",
      description: isEs
        ? "Condiciones de reserva prioritarias y tarifas exclusivas al reservar directo."
        : "Priority booking windows, flexible check-in arrangements, and exclusive direct privileges.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: isEs ? "Únase a TicoTico" : "Join TicoTico",
      description: isEs
        ? "Regístrese para formar parte de nuestra comunidad de huéspedes distinguidos."
        : "Register to become part of our inner circle of returning guests.",
    },
    {
      step: "02",
      title: isEs ? "Reserve Fincas Exclusivas" : "Reserve Private Estates",
      description: isEs
        ? "Reserve residencias y villas directamente para desbloquear privilegios automáticos."
        : "Book private villas directly to unlock automatic preferred guest privileges.",
    },
    {
      step: "03",
      title: isEs ? "Disfrute de Beneficios VIP" : "Enjoy Bespoke Privileges",
      description: isEs
        ? "Acceda a servicios de concierge personalizados en cada viaje a Costa Rica."
        : "Experience personalized VIP concierge services on every return to Costa Rica.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E]">
      {/* 1. HERO SECTION */}
      <section className="relative h-[500px] lg:h-[580px] w-full flex flex-col justify-center items-center overflow-hidden border-b border-[#C89B3C]/20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2400&q=90"
            alt="Luxury Costa Rica tropical estate pool and sunset view"
            className="hero-villa-image w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06352A]/90 via-[#06352A]/70 to-[#0B4D3B]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/95 via-transparent to-black/30" />
        </div>

        <Container className="relative z-10 text-center space-y-4 my-auto pt-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C89B3C] backdrop-blur-md"
          >
            <Crown className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{isEs ? "MEMBRESÍA EXCLUSIVA" : "EXCLUSIVE MEMBERSHIP"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F3]"
          >
            {isEs ? "Permanezca Más Tiempo. Experimente Más." : "Stay Longer. Experience More."}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-base sm:text-lg text-[#E8EFE9] max-w-2xl mx-auto leading-relaxed font-light"
          >
            {isEs
              ? "Un programa de reconocimiento creado para nuestros huéspedes distinguidos en Costa Rica."
              : "A recognition framework built for our distinguished returning guests in Costa Rica."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="pt-2"
          >
            <Link href="/api/auth/register">
              <Button variant="primary" size="lg" className="mx-auto flex items-center justify-center gap-2">
                <span>{isEs ? "UNIRSE A TICOTICO" : "JOIN TICOTICO"}</span>
                <ArrowRight className="w-4 h-4 text-[#06352A]" />
              </Button>
            </Link>
          </motion.div>
        </Container>
      </section>

      {/* 2. VALUE PROPOSITION & PHILOSOPHY */}
      <Section variant="cream">
        <Container>
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C89B3C] font-semibold">
              {isEs ? "FILOSOFÍA DE HOSPITALIDAD" : "HOSPITALITY PHILOSOPHY"}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#06352A]">
              {isEs ? "Reconocimiento y Privilegios Personalizados" : "Tailored Recognition & Privileges"}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F6368] font-light leading-relaxed">
              {isEs
                ? "En TicoTico, la lealtad trasciende los puntos tradicionales. Nos enfocamos en comprender sus preferencias únicas para garantizar que cada estancia supere las expectativas."
                : "At TicoTico, membership transcends conventional points. We focus on understanding your unique preferences to ensure every return to Costa Rica feels like coming home."}
            </p>
          </div>

          {/* 3. BENEFITS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {benefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card variant="light" className="p-8 text-center space-y-4 h-full">
                    <div className="w-12 h-12 rounded-full bg-[#06352A]/10 border border-[#C89B3C]/40 flex items-center justify-center mx-auto text-[#C89B3C]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#06352A]">{item.title}</h3>
                    <p className="text-xs text-[#5F6368] leading-relaxed font-light">{item.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* 4. HOW IT WORKS */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C89B3C] font-semibold">
              {isEs ? "PROCESO SENCILLO" : "HOW IT WORKS"}
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#06352A]">
              {isEs ? "Tres Pasos Hacia una Experiencia Exclusiva" : "Three Steps to Elevate Your Stays"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <Card key={idx} variant="light" className="p-8 space-y-3 relative overflow-hidden">
                <span className="font-serif text-4xl font-bold text-[#C89B3C]/30 block">{step.step}</span>
                <h4 className="font-serif text-lg font-bold text-[#06352A]">{step.title}</h4>
                <p className="text-xs text-[#5F6368] leading-relaxed font-light">{step.description}</p>
              </Card>
            ))}
          </div>

          {/* 5. CTA SECTION */}
          <div className="mt-20 text-center space-y-6">
            <h3 className="font-serif text-3xl font-bold text-[#06352A]">
              {isEs ? "¿Listo para Experimentar Costa Rica de Manera Extraordinaria?" : "Ready to Experience Costa Rica Beyond Expectations?"}
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/api/auth/register">
                <Button variant="primary" size="lg">
                  {isEs ? "REGISTRARSE AHORA" : "CREATE MEMBERSHIP ACCOUNT"}
                </Button>
              </Link>
              <Link href="/properties">
                <Button variant="outline" size="lg" className="text-[#06352A] border-[#06352A]/30">
                  {isEs ? "EXPLORAR FINCAS" : "EXPLORE ESTATES"}
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
