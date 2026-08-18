"use client";

import { useState } from "react";
import { OFFERS, Offer } from "@/data/mockData";
import { Tag, Calendar, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { generateLocalizedPath } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Button, Card, Container, Section } from "@/components/ui";

export default function OffersPage() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const categories = [
    { id: "ALL", label: "ALL OFFERS", labelEs: "TODAS LAS OFERTAS" },
    { id: "STAY", label: "STAY PRIVILEGES", labelEs: "ESTANCIAS PROLONGADAS" },
    { id: "SEASONAL", label: "SEASONAL ESCAPES", labelEs: "OFERTAS DE TEMPORADA" },
    { id: "EXPERIENCE", label: "EXPERIENCES", labelEs: "EXPERIENCIAS" },
  ];

  const filteredOffers = OFFERS.filter((offer) => {
    if (selectedCategory === "ALL") return true;
    return (
      offer.title.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      offer.description.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E]">
      {/* 1. CINEMATIC LUXURY HERO */}
      <section className="relative h-[500px] lg:h-[580px] w-full flex flex-col justify-center items-center overflow-hidden border-b border-[#C89B3C]/20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=90"
            alt="Costa Rica luxury oceanfront resort with infinity pool at sunset"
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
            <Tag className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{isEs ? "PRIVILEGIOS EXCLUSIVOS" : "EXCLUSIVE PRIVILEGES"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F3]"
          >
            {isEs ? "Ofertas Temporales de Lujo" : "Exceptional Stays, Thoughtfully Curated"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-base sm:text-lg text-[#E8EFE9] max-w-2xl mx-auto leading-relaxed font-light"
          >
            {isEs
              ? "Aproveche las tarifas directas de temporada, traslados en helicóptero de cortesía y créditos de spa."
              : "Take advantage of special seasonal direct rates, complimentary helicopter transfers, and villa resort credits."}
          </motion.p>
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

      {/* 3. OFFERS GRID */}
      <Section variant="cream" className="pt-8">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredOffers.map((offer: Offer, idx: number) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
              >
                <Card variant="light" className="flex flex-col justify-between group shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 h-full">
                  {/* Image Container */}
                  <div className="relative h-64 w-full overflow-hidden">
                    <img
                      src={offer.image}
                      alt={isEs && offer.titleEs ? offer.titleEs : offer.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/80 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4 bg-[#C89B3C] text-[#06352A] text-[10px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-md">
                      {offer.discount}
                    </div>

                    <div className="absolute bottom-4 left-4 text-xs font-semibold text-[#FAF8F3] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
                      <span>{offer.minNights} {isEs ? "noches min." : "nights min."}</span>
                    </div>
                  </div>

                  {/* Offer Details */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#C89B3C] font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" />
                        <span>{isEs && offer.validityEs ? offer.validityEs : offer.validity}</span>
                      </div>
                      <h2 className="font-serif text-2xl font-bold text-[#06352A] group-hover:text-[#0B4D3B] transition-colors">
                        {isEs && offer.titleEs ? offer.titleEs : offer.title}
                      </h2>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">
                        {isEs && offer.descriptionEs ? offer.descriptionEs : offer.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-[#C89B3C]/15">
                      <div className="bg-[#FAF8F3] border border-[#C89B3C]/30 p-3 rounded-xl flex justify-between items-center text-xs">
                        <span className="text-[#5F6368] font-medium">{isEs ? "Código Promo:" : "Promo Code:"}</span>
                        <span className="font-mono text-[#06352A] font-bold tracking-widest bg-[#C89B3C]/20 px-2.5 py-1 rounded">
                          {offer.code}
                        </span>
                      </div>

                      <Link href={generateLocalizedPath(`/properties?offer=${offer.code}`, lang)} className="block w-full">
                        <Button
                          variant="secondary"
                          size="md"
                          className="w-full flex items-center justify-center gap-2"
                        >
                          <span>{isEs ? "RECLAMAR OFERTA" : "CLAIM PRIVILEGE"}</span>
                          <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
