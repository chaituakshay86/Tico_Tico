"use client";

import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { motion } from "framer-motion";
import BookingSearch from "@/components/BookingSearch";
import PropertyCard from "@/components/PropertyCard";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import WhyBookDirect from "@/components/WhyBookDirect";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import { PROPERTIES, DESTINATIONS } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";
import { generateLocalizedPath } from "@/lib/i18n";

export default function Home() {
  const { lang, t } = useLanguage();
  const featuredProperties = PROPERTIES.slice(0, 6);

  return (
    <div className="relative min-h-screen bg-[#FAF8F3] text-[#0A241C] overflow-x-hidden">
      {/* FULL SCREEN CINEMATIC HERO SECTION */}
      <section className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-center items-center overflow-hidden pt-28 pb-20">
        {/* Layer 1: Background Ken Burns Cinematic Visual */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=90"
            alt="Premium Costa Rica villa with infinity pool and tropical landscape"
            className="hero-villa-image w-full h-full object-cover object-center"
          />
          {/* Subtle multi-layer deep green gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06352A]/90 via-[#06352A]/70 to-[#0B4D3B]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/95 via-[#06352A]/25 to-black/30" />

          {/* Layer 2: Subtle Ambient Light Particle/Ray Overlay */}
          <div className="hero-villa-glow absolute top-1/4 left-1/3 w-[28rem] h-[28rem] bg-[#C89B3C]/18 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[30rem] h-[20rem] bg-[#7AC7B0]/10 rounded-full blur-[120px] pointer-events-none" />
        </div>

        {/* Hero Content with Framer Motion animations */}
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#06352A]/80 border border-[#C89B3C]/40 text-xs uppercase tracking-widest text-[#C89B3C] backdrop-blur-md"
          >
            <Compass className="w-4 h-4 text-[#C89B3C]" />
            <span>{t("hero.badge")}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FAF8F3] leading-[1.15]"
          >
            {t("hero.title_part1")} <br />
            <span className="text-[#C89B3C] italic font-normal">{t("hero.title_part2")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            className="text-base sm:text-lg text-[#E8EFE9] max-w-2xl mx-auto font-sans font-light leading-relaxed"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href={generateLocalizedPath("/properties", lang)}
              className="w-full sm:w-auto bg-gradient-to-r from-[#C89B3C] to-[#B0873E] hover:from-[#E5C875] hover:to-[#C89B3C] text-[#06352A] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-[#C89B3C]/25 flex items-center justify-center gap-2 hover:scale-105"
            >
              <span>{t("hero.cta_primary")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={generateLocalizedPath("/properties", lang)}
              className="w-full sm:w-auto border border-[#C89B3C]/50 hover:border-[#C89B3C] text-[#FAF8F3] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 bg-[#06352A]/60 backdrop-blur-md hover:bg-[#0B4D3B]"
            >
              {t("hero.cta_secondary")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* BOOKING SEARCH COMPONENT OVERLAY */}
      <BookingSearch />

      {/* FEATURED PROPERTIES SECTION (Warm Cream Background #FAF8F3) */}
      <section className="py-28 max-w-7xl mx-auto px-6 relative z-10 bg-[#FAF8F3]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#C89B3C] font-semibold">
              {t("featured.badge")}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0A241C]">
              {t("featured.title")}
            </h2>
          </div>
          <Link
            href={generateLocalizedPath("/properties", lang)}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#0B4D3B] font-bold hover:text-[#C89B3C] transition-colors"
          >
            <span>{t("featured.view_all")}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Single-Row Horizontal Property Carousel */}
        <FeaturedCarousel properties={PROPERTIES} />

        {/* Centered CTA button at bottom of section */}
        <div className="text-center mt-16">
          <Link
            href={generateLocalizedPath("/properties", lang)}
            className="inline-flex items-center gap-3 bg-[#0B4D3B] hover:bg-[#06352A] text-[#FAF8F3] font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all shadow-xl hover:scale-105"
          >
            <span>{t("featured.view_all")}</span>
            <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
          </Link>
        </div>
      </section>

      {/* DESTINATIONS SECTION (Deep Forest Green Background #06352A) */}
      <section className="py-24 bg-[#06352A] text-[#FAF8F3] relative overflow-hidden border-t border-b border-[#C89B3C]/20">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-4"
          >
            <span className="text-xs uppercase tracking-widest text-[#C89B3C] font-semibold">
              {t("destinations.badge")}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#FAF8F3]">
              {t("destinations.title")}
            </h2>
            <p className="text-sm text-[#E8EFE9]/85 leading-relaxed">
              {t("destinations.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DESTINATIONS.map((dest, idx) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
              >
                <Link
                  href={generateLocalizedPath(`/destinations#${dest.slug}`, lang)}
                  className="group relative h-96 rounded-[20px] overflow-hidden border border-[#C89B3C]/25 flex flex-col justify-end p-6 shadow-2xl block hover:-translate-y-1 transition-all duration-500"
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06352A] via-[#06352A]/40 to-transparent" />
                  <div className="relative z-10 space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#C89B3C] font-semibold">
                      {dest.propertiesCount} {t("destinations.private_estates")}
                    </span>
                    <h3 className="font-serif text-2xl text-[#FAF8F3] font-bold group-hover:text-[#C89B3C] transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-[#E8EFE9]/90 line-clamp-2">
                      {lang === "es" && dest.taglineEs ? dest.taglineEs : dest.tagline}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BOOK DIRECT (Warm Sand Background #F7F5F1) */}
      <WhyBookDirect />

      {/* TESTIMONIALS (Pure White Background #FFFFFF) */}
      <Testimonials />

      {/* NEWSLETTER (Deep Forest Green #06352A) */}
      <Newsletter />
    </div>
  );
}
