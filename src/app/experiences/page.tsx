"use client";

import { useState } from "react";
import Link from "next/link";
import { EXPERIENCES, Experience } from "@/data/mockData";
import { Clock, MapPin, Sparkles, ArrowRight, ShieldCheck, Compass, Star, Users, CheckCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { generateLocalizedPath } from "@/lib/i18n";
import { motion } from "framer-motion";
import ExperienceModal from "@/components/ExperienceModal";
import { Button, Card, Container, Section } from "@/components/ui";

export default function ExperiencesPage() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedReserveExperience, setSelectedReserveExperience] = useState<Experience | null>(null);

  const categories = [
    { id: "ALL", label: "ALL EXPERIENCES", labelEs: "TODAS LAS EXPERIENCIAS" },
    { id: "Yacht Charter", label: "YACHT CHARTER", labelEs: "NAVEGACIÓN Y YATES" },
    { id: "Aviation", label: "AVIATION", labelEs: "AVIACIÓN PRIVADA" },
    { id: "Culinary", label: "CULINARY", labelEs: "GASTRONOMÍA" },
    { id: "Adventure", label: "ADVENTURE", labelEs: "AVENTURA" },
    { id: "Wellness", label: "WELLNESS", labelEs: "BIENESTAR" },
  ];

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (selectedCategory === "ALL") return true;
    return exp.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const scrollToGrid = () => {
    const el = document.getElementById("experiences-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E]">
      {/* 1. CINEMATIC LUXURY HERO */}
      <section className="relative h-[500px] lg:h-[580px] w-full flex flex-col justify-center items-center overflow-hidden border-b border-[#C89B3C]/20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2400&q=90"
            alt="Cinematic Costa Rica private yacht sailing along Pacific coastline"
            className="hero-villa-image w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06352A]/90 via-[#06352A]/70 to-[#0B4D3B]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/95 via-transparent to-black/40" />
        </div>

        <Container className="relative z-10 text-center space-y-6 my-auto pt-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C89B3C] backdrop-blur-md"
          >
            <Compass className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{isEs ? "EXPERIENCIAS DE CONCIERGE VIP" : "VIP CONCIERGE EXPERIENCES"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F3]"
          >
            {isEs ? "Viajes Exclusivos y Privados" : "Journeys Beyond the Ordinary"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-base sm:text-lg text-[#E8EFE9] max-w-2xl mx-auto leading-relaxed font-light"
          >
            {isEs
              ? "Aventuras marítimas en yates privados, vuelos en helicóptero a los volcanes y cenas con chefs galardonados."
              : "Private yacht charters, executive volcano helicopter flights, and bespoke in-villa Michelin dining."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="pt-2"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={scrollToGrid}
              className="flex items-center justify-center gap-2 mx-auto"
            >
              <span>{isEs ? "EXPLORAR EXPERIENCIAS" : "EXPLORE EXPERIENCES"}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </Container>
      </section>

      {/* 2. CATEGORY NAVIGATION BAR */}
      <Container className="pt-12 pb-4">
        <div className="flex items-center justify-center flex-wrap gap-3 border-b border-[#C89B3C]/20 pb-6">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all border focus-ring ${
                  isActive
                    ? "bg-[#06352A] text-[#FAF8F3] border-[#06352A] shadow-md scale-105"
                    : "bg-[#FFFFFF] text-[#06352A] border-[#C89B3C]/30 hover:border-[#C89B3C] hover:bg-[#FAF8F3]"
                }`}
              >
                {isEs ? cat.labelEs : cat.label}
              </button>
            );
          })}
        </div>
      </Container>

      {/* 3. EXPERIENCE CARDS GRID */}
      <Section variant="cream" id="experiences-grid" className="pt-8">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C89B3C] font-semibold">
              {isEs ? "COLECCIÓN DE ULTRA LUJO" : "ULTRA-LUXURY CATALOG"}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#06352A]">
              {isEs ? "Experiencias Curadas TicoTico" : "Curated Luxury Experiences"}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F6368] font-light leading-relaxed">
              {isEs
                ? "Información detallada, itinerarios privados e inmersiones extraordinarias para cada aventura."
                : "Every experience provides complete details, private itineraries, and high-touch concierge service."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {filteredExperiences.map((exp, idx) => {
              const title = isEs && exp.titleEs ? exp.titleEs : exp.title;
              const location = isEs && exp.locationEs ? exp.locationEs : exp.location;
              const duration = isEs && exp.durationEs ? exp.durationEs : exp.duration;
              const groupSize = isEs && exp.groupSizeEs ? exp.groupSizeEs : exp.groupSize;
              const shortDesc = isEs && exp.shortDescriptionEs ? exp.shortDescriptionEs : exp.shortDescription;
              const difficulty = isEs && exp.difficultyEs ? exp.difficultyEs : exp.difficulty;
              const type = isEs && exp.typeEs ? exp.typeEs : exp.type;
              const priceUnit = isEs && exp.priceUnitEs ? exp.priceUnitEs : exp.priceUnit;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                >
                  <Card variant="light" className="flex flex-col justify-between group shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 h-full">
                    {/* Visual Card Header */}
                    <div className="relative h-72 w-full overflow-hidden">
                      <img
                        src={exp.heroImage || (exp.galleryImages && exp.galleryImages[0]) || exp.image}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/90 via-[#06352A]/40 to-transparent" />

                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="bg-[#06352A]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#C89B3C]/35 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C89B3C]">
                          {exp.category}
                        </span>
                        <span className="bg-[#06352A]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#C89B3C]/35 text-[10px] font-semibold text-[#FAF8F3] flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                          {type}
                        </span>
                      </div>

                      <div className="absolute top-4 right-4 bg-[#06352A]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#C89B3C]/35 flex items-center gap-1 text-xs text-[#C89B3C] font-semibold">
                        <Star className="w-3.5 h-3.5 fill-[#C89B3C]" />
                        <span>{exp.rating}</span>
                        <span className="text-[#E8EFE9]/80 font-normal">({exp.reviewsCount})</span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 text-[#FAF8F3]">
                        <div className="flex items-center gap-1.5 text-xs text-[#C89B3C] mb-1 font-medium">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{location}</span>
                        </div>
                        <h3 className="font-serif text-2xl font-bold text-[#FAF8F3] leading-snug">{title}</h3>
                      </div>
                    </div>

                    {/* Information Section */}
                    <div className="p-6 space-y-6 flex-grow flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-2 bg-[#FAF8F3] p-3 rounded-2xl border border-[#C89B3C]/20 text-center text-xs text-[#06352A]">
                          <div>
                            <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                              {isEs ? "Duración" : "Duration"}
                            </span>
                            <span className="font-serif font-bold text-sm text-[#06352A]">{duration}</span>
                          </div>
                          <div className="border-x border-[#C89B3C]/20">
                            <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                              {isEs ? "Huéspedes" : "Guests"}
                            </span>
                            <span className="font-serif font-bold text-sm text-[#06352A]">{groupSize}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                              {isEs ? "Dificultad" : "Level"}
                            </span>
                            <span className="font-serif font-bold text-sm text-[#06352A]">{difficulty || "All Levels"}</span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#5F6368] leading-relaxed font-light">{shortDesc}</p>

                        <div className="space-y-2 pt-1">
                          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#06352A] block">
                            {isEs ? "Incluye:" : "Includes:"}
                          </span>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#06352A]">
                            {(isEs && exp.whatsIncludedEs ? exp.whatsIncludedEs : (exp.whatsIncluded || []))
                              .slice(0, 4)
                              .map((item: string, i: number) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <CheckCircle className="w-3.5 h-3.5 text-[#C89B3C] shrink-0 mt-0.5" />
                                  <span className="line-clamp-1">{item}</span>
                                </li>
                              ))}
                          </ul>
                        </div>
                      </div>

                      {/* Pricing & Actions */}
                      <div className="border-t border-[#C89B3C]/20 pt-5 space-y-4">
                        <div className="flex items-baseline justify-between">
                          <div>
                            <span className="text-xs text-[#5F6368] uppercase tracking-wider block font-medium">
                              {isEs ? "Desde" : "From"}
                            </span>
                            <span className="text-3xl font-serif font-bold text-[#06352A]">
                              ${(exp.startingPrice ?? exp.pricePerPerson ?? 0).toLocaleString()}
                            </span>
                            <span className="text-xs text-[#5F6368] ml-1 uppercase">/ {priceUnit}</span>
                          </div>

                          <span className="text-[11px] font-semibold text-[#C89B3C] bg-[#06352A] px-3 py-1 rounded-full border border-[#C89B3C]/30">
                            {isEs ? "Mejor Época:" : "Best time:"} {exp.bestTime}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <Link href={generateLocalizedPath(`/experiences/${exp.id}`, lang)} className="block w-full">
                            <Button variant="outline" size="sm" className="w-full text-[#06352A] border-[#06352A]/30">
                              {isEs ? "VER EXPERIENCIA" : "VIEW EXPERIENCE"}
                            </Button>
                          </Link>

                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setSelectedReserveExperience(exp)}
                            className="w-full flex items-center justify-center gap-1"
                          >
                            <span>{isEs ? "RESERVAR" : "RESERVE EXPERIENCE"}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C]" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Reservation Modal */}
      {selectedReserveExperience && (
        <ExperienceModal
          experience={selectedReserveExperience}
          onClose={() => setSelectedReserveExperience(null)}
        />
      )}
    </div>
  );
}
