"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { EXPERIENCES } from "@/data/mockData";
import {
  Star,
  MapPin,
  Clock,
  Users,
  ShieldCheck,
  CheckCircle,
  XCircle,
  Briefcase,
  ArrowLeft,
  Calendar,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Award
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import ExperienceModal from "@/components/ExperienceModal";

export default function ExperienceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const experienceId = params.id as string;
  const experience = EXPERIENCES.find((e) => e.id === experienceId) || EXPERIENCES[0];

  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "itinerary" | "included" | "gallery">("overview");

  const title = isEs && experience.titleEs ? experience.titleEs : experience.title;
  const location = isEs && experience.locationEs ? experience.locationEs : experience.location;
  const duration = isEs && experience.durationEs ? experience.durationEs : experience.duration;
  const groupSize = isEs && experience.groupSizeEs ? experience.groupSizeEs : experience.groupSize;
  const detailedDesc = (isEs && experience.detailedDescriptionEs) ? experience.detailedDescriptionEs : (experience.detailedDescription || experience.description);
  const difficulty = isEs && experience.difficultyEs ? experience.difficultyEs : experience.difficulty;
  const type = isEs && experience.typeEs ? experience.typeEs : experience.type;
  const priceUnit = isEs && experience.priceUnitEs ? experience.priceUnitEs : experience.priceUnit;
  const bestTime = isEs && experience.bestTimeEs ? experience.bestTimeEs : experience.bestTime;

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E]">
      {/* Back Button Bar */}
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <Link
          href="/experiences"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#06352A] hover:text-[#C89B3C] transition-colors bg-white px-4 py-2 rounded-full border border-[#C89B3C]/20 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEs ? "VOLVER A EXPERIENCIAS" : "BACK TO EXPERIENCES"}</span>
        </Link>
      </div>

      {/* LARGE CINEMATIC HERO */}
      <section className="relative h-[60vh] lg:h-[70vh] w-full max-w-7xl mx-auto rounded-[32px] overflow-hidden shadow-2xl border border-[#C89B3C]/30 mb-12">
        <img
          src={experience.heroImage}
          alt={title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/90 via-[#06352A]/40 to-black/20" />

        {/* Hero Overlay Content */}
        <div className="absolute bottom-8 left-8 right-8 text-[#FAF8F3] space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-[#C89B3C] text-[#06352A] font-bold text-[10px] uppercase tracking-[0.24em] px-3.5 py-1.5 rounded-full shadow-md">
              {experience.category}
            </span>
            <span className="bg-[#06352A]/85 border border-[#C89B3C]/40 text-[#FAF8F3] text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
              {type}
            </span>
            <div className="bg-[#06352A]/85 border border-[#C89B3C]/40 text-[#C89B3C] text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-[#C89B3C]" />
              <span>{experience.rating}</span>
              <span className="text-[#E8EFE9]/80 font-normal">({experience.reviewsCount} {isEs ? "Reseñas" : "Reviews"})</span>
            </div>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#FAF8F3] leading-tight">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#E8EFE9]">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C89B3C]" /> {location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#C89B3C]" /> {duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#C89B3C]" /> {groupSize}
            </span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left 2 Columns: Details & Itinerary */}
        <div className="lg:col-span-2 space-y-10">
          {/* Navigation Tabs */}
          <div className="flex border-b border-[#C89B3C]/20 gap-6 text-xs font-semibold uppercase tracking-[0.2em]">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`pb-4 transition-all ${
                activeTab === "overview"
                  ? "border-b-2 border-[#06352A] text-[#06352A]"
                  : "text-[#5F6368] hover:text-[#06352A]"
              }`}
            >
              {isEs ? "DESCRIPCIÓN" : "OVERVIEW"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("itinerary")}
              className={`pb-4 transition-all ${
                activeTab === "itinerary"
                  ? "border-b-2 border-[#06352A] text-[#06352A]"
                  : "text-[#5F6368] hover:text-[#06352A]"
              }`}
            >
              {isEs ? "ITINERARIO" : "ITINERARY"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("included")}
              className={`pb-4 transition-all ${
                activeTab === "included"
                  ? "border-b-2 border-[#06352A] text-[#06352A]"
                  : "text-[#5F6368] hover:text-[#06352A]"
              }`}
            >
              {isEs ? "INCLUYE / LLEVAR" : "INCLUDED / BRING"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("gallery")}
              className={`pb-4 transition-all ${
                activeTab === "gallery"
                  ? "border-b-2 border-[#06352A] text-[#06352A]"
                  : "text-[#5F6368] hover:text-[#06352A]"
              }`}
            >
              {isEs ? "GALERÍA" : "GALLERY"}
            </button>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-[#06352A]">
                  {isEs ? "Acerca de esta Experiencia" : "About This Experience"}
                </h3>
                <p className="text-base text-[#5F6368] font-light leading-relaxed whitespace-pre-line">
                  {detailedDesc}
                </p>
              </div>

              {/* Highlights & Best Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FFFFFF] p-6 rounded-2xl border border-[#C89B3C]/20 shadow-sm">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C89B3C]">
                    {isEs ? "MEJOR ÉPOCA / HORARIO" : "BEST TIME"}
                  </span>
                  <p className="text-sm font-semibold text-[#06352A]">{bestTime}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C89B3C]">
                    {isEs ? "NIVEL DE DIFICULTAD" : "DIFFICULTY LEVEL"}
                  </span>
                  <p className="text-sm font-semibold text-[#06352A]">{difficulty || "All Levels"}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ITINERARY TAB */}
          {activeTab === "itinerary" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-[#06352A]">
                {isEs ? "Itinerario Privado" : "Detailed Private Itinerary"}
              </h3>
              <div className="relative border-l-2 border-[#C89B3C]/40 pl-6 ml-3 space-y-8">
                {(experience.itinerary || []).map((step: { time?: string; title?: string; titleEs?: string; description?: string; descriptionEs?: string }, i: number) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#06352A] border-2 border-[#C89B3C]" />
                    <span className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider">{step.time}</span>
                    <h4 className="font-serif text-lg font-bold text-[#06352A]">{isEs && step.titleEs ? step.titleEs : step.title}</h4>
                    <p className="text-xs text-[#5F6368] font-light leading-relaxed mt-1">{isEs && step.descriptionEs ? step.descriptionEs : step.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* INCLUDED TAB */}
          {activeTab === "included" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-[#C89B3C]/20 space-y-3">
                  <h4 className="font-serif text-lg font-bold text-[#06352A] flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-[#C89B3C]" />
                    {isEs ? "Qué Incluye" : "What's Included"}
                  </h4>
                  <ul className="space-y-2 text-xs text-[#06352A]">
                    {(isEs && experience.whatsIncludedEs ? experience.whatsIncludedEs : (experience.whatsIncluded || [])).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#C89B3C] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#C89B3C]/20 space-y-3">
                  <h4 className="font-serif text-lg font-bold text-[#06352A] flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-500/80" />
                    {isEs ? "Qué No Incluye" : "What's Not Included"}
                  </h4>
                  <ul className="space-y-2 text-xs text-[#5F6368]">
                    {(isEs && experience.whatsNotIncludedEs ? experience.whatsNotIncludedEs : (experience.whatsNotIncluded || [])).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-red-400 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* What to bring */}
              <div className="bg-white p-6 rounded-2xl border border-[#C89B3C]/20 space-y-3">
                <h4 className="font-serif text-lg font-bold text-[#06352A] flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#C89B3C]" />
                  {isEs ? "Qué Traer" : "What to Bring"}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#06352A]">
                  {(isEs && experience.whatToBringEs ? experience.whatToBringEs : (experience.whatToBring || [])).map((item: string, i: number) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C89B3C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* GALLERY TAB */}
          {activeTab === "gallery" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(experience.galleryImages || []).map((img: string, i: number) => (
                <div key={i} className="h-60 rounded-2xl overflow-hidden shadow-md">
                  <img src={img} alt={`Gallery image ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Right Column: Pricing & Reservation Box */}
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] p-8 rounded-[28px] border border-[#C89B3C]/30 shadow-xl space-y-6 sticky top-28">
            <div className="space-y-2 border-b border-[#C89B3C]/20 pb-6">
              <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#C89B3C]">
                {isEs ? "PRECIO DESDE" : "STARTING RATE"}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-serif font-bold text-[#06352A]">
                  ${(experience.startingPrice ?? experience.pricePerPerson ?? 0).toLocaleString()}
                </span>
                <span className="text-xs text-[#5F6368] uppercase">/ {priceUnit}</span>
              </div>
            </div>

            <div className="space-y-3 text-xs text-[#06352A]">
              <div className="flex justify-between py-1 border-b border-[#C89B3C]/10">
                <span className="text-[#5F6368]">{isEs ? "Capacidad Máxima:" : "Maximum Guests:"}</span>
                <span className="font-bold">{groupSize}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#C89B3C]/10">
                <span className="text-[#5F6368]">{isEs ? "Duración Total:" : "Total Duration:"}</span>
                <span className="font-bold">{duration}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#C89B3C]/10">
                <span className="text-[#5F6368]">{isEs ? "Tipo de Servicio:" : "Service Type:"}</span>
                <span className="font-bold">{type}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsReserveModalOpen(true)}
              className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.24em] py-4 rounded-full transition-all shadow-xl hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <span>{isEs ? "RESERVAR EXPERIENCIA" : "RESERVE EXPERIENCE"}</span>
              <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
            </button>

            <div className="pt-2 text-center text-[11px] text-[#5F6368] flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span>{isEs ? "Atención Personalizada de Concierge 24/7" : "24/7 VIP Concierge Confirmation"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reservation Modal */}
      {isReserveModalOpen && (
        <ExperienceModal
          experience={experience}
          onClose={() => setIsReserveModalOpen(false)}
        />
      )}
    </div>
  );
}
