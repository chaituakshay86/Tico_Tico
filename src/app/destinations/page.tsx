"use client";

import Link from "next/link";
import { DESTINATIONS, Destination } from "@/data/mockData";
import { ArrowRight, Sparkles, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Button, Card, Container, Section } from "@/components/ui";

export default function DestinationsPage() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  // Curated highlights per destination
  const getDestinationHighlights = (slug: string) => {
    switch (slug) {
      case "papagayo":
        return isEs
          ? ["Fincas costeras de lujo", "Playas privadas", "Aventuras marinas", "Alta gastronomía"]
          : ["Luxury coastal estates", "Private beaches", "Deep-water adventures", "Fine dining"];
      case "manuel-antonio":
        return isEs
          ? ["Selva tropical primaria", "Vida silvestre abundante", "Playas vírgenes", "Villas en acantilados"]
          : ["Primary rainforest", "Abundant wildlife", "Secluded beaches", "Clifftop luxury villas"];
      case "arenal":
        return isEs
          ? ["Vistas al volcán", "Aguas termales minerales", "Aventura en selva", "Rituales de bienestar"]
          : ["Volcano vistas", "Geothermal springs", "Rainforest adventure", "Wellness rituals"];
      case "santa-teresa":
        return isEs
          ? ["Cultura de surf chic", "Atardeceres en la playa", "Lujo boutique", "Estilo de vida holístico"]
          : ["Chic surf culture", "Sunset beaches", "Boutique luxury", "Holistic wellness"];
      case "nosara":
        return isEs
          ? ["Capital de bienestar", "Pavellón de yoga", "Reservas de tortugas", "Lujo tranquilo"]
          : ["Wellness capital", "Yoga shalas", "Turtle reserves", "Quiet eco-luxury"];
      default:
        return isEs
          ? ["Costa del Pacífico", "Resorts de lujo", "Villas privadas", "Marinas y catamarán"]
          : ["Pacific coastline", "Luxury resorts", "Private villas", "Water activities & marina"];
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E]">
      {/* 1. CINEMATIC LUXURY HERO SECTION */}
      <section className="relative h-[500px] lg:h-[580px] w-full flex flex-col justify-center items-center overflow-hidden border-b border-[#C89B3C]/20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=90"
            alt="Aerial view of Costa Rica turquoise Pacific coastline meeting rainforest"
            className="hero-villa-image w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06352A]/90 via-[#06352A]/70 to-[#0B4D3B]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/95 via-transparent to-black/30" />
        </div>

        <Container className="relative z-10 text-center space-y-6 my-auto pt-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C89B3C] backdrop-blur-md"
          >
            <Compass className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{isEs ? "DESTINOS EN COSTA RICA" : "COSTA RICA DESTINATIONS"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F3] leading-[1.12]"
          >
            {isEs
              ? "Descubra los Enclaves Más Excepcionales de Costa Rica"
              : "Discover Costa Rica's Most Exceptional Enclaves"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-base sm:text-lg text-[#E8EFE9] max-w-3xl mx-auto leading-relaxed font-light"
          >
            {isEs
              ? "Desde costas del Pacífico y santuarios en la selva hasta vibrantes pueblos de surf y paisajes volcánicos, descubra los destinos que definen la experiencia TicoTico."
              : "From Pacific coastlines and rainforest sanctuaries to vibrant surf towns and volcanic landscapes, discover the destinations that define the TicoTico experience."}
          </motion.p>
        </Container>
      </section>

      {/* 2. EDITORIAL DESTINATION DISCOVERY GRID */}
      <Section variant="cream">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C89B3C] font-semibold">
              {isEs ? "REGIONES DESTACADAS" : "CURATED REGIONS"}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#06352A]">
              {isEs ? "Fincas y Santuarios Privados" : "Private Estates & Enclaves"}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F6368] font-light leading-relaxed">
              {isEs
                ? "Explore cada micro-ubicación seleccionada por su entorno natural y excelencia en hospitalidad."
                : "Explore each micro-location curated for its untouched natural setting and hospitality excellence."}
            </p>
          </div>

          <div className="space-y-16">
            {DESTINATIONS.map((dest: Destination, idx: number) => {
              const highlights = getDestinationHighlights(dest.slug);

              return (
                <motion.div
                  key={dest.id}
                  id={dest.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <Card
                    variant="light"
                    className={`flex flex-col lg:flex-row items-stretch group transition-all duration-500 hover:shadow-2xl hover:-translate-y-1.5 ${
                      idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Visual Card Side */}
                    <div className="w-full lg:w-1/2 relative h-[360px] lg:h-auto overflow-hidden">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/80 via-transparent to-transparent lg:hidden" />

                      <div className="absolute top-6 left-6 bg-[#06352A]/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C89B3C]/35 text-xs text-[#FAF8F3] font-medium">
                        <span className="text-[#C89B3C] font-semibold mr-1.5">•</span>
                        {isEs && dest.vibeEs ? dest.vibeEs : dest.vibe}
                      </div>
                    </div>

                    {/* Editorial Content Side */}
                    <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
                            {dest.propertiesCount} {isEs ? "fincas exclusivas" : "private residences"}
                          </span>
                        </div>

                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#06352A] group-hover:text-[#0B4D3B] transition-colors">
                          {dest.name}
                        </h2>

                        <h3 className="text-xs sm:text-sm text-[#0B4D3B] font-semibold tracking-wide uppercase">
                          {isEs && dest.taglineEs ? dest.taglineEs : dest.tagline}
                        </h3>

                        <p className="text-sm text-[#5F6368] leading-relaxed font-light">
                          {isEs && dest.descriptionEs ? dest.descriptionEs : dest.description}
                        </p>

                        {/* Highlights */}
                        <div className="pt-2 flex flex-wrap gap-2">
                          {highlights.map((item, hIdx) => (
                            <span
                              key={hIdx}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B3C]/20 bg-[#FAF8F3] px-3.5 py-1.5 text-[11px] font-semibold text-[#06352A]"
                            >
                              <Sparkles className="h-3 w-3 text-[#C89B3C]" />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Explore Destination CTA */}
                      <div className="pt-4 border-t border-[#C89B3C]/15">
                        <Link href={`/properties?destination=${dest.slug}`} className="block w-full">
                          <Button
                            variant="secondary"
                            size="lg"
                            className="w-full flex items-center justify-between gap-2"
                          >
                            <span>{isEs ? `EXPLORAR FINCAS EN ${dest.name.toUpperCase()}` : `EXPLORE ${dest.name.toUpperCase()} ESTATES`}</span>
                            <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </Section>
    </div>
  );
}
