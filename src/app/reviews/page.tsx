"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star, MessageSquare, ShieldCheck, ArrowRight, Compass, RefreshCw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Button, Card, Container, Section } from "@/components/ui";
import { integrationGateway } from "@/lib/integrations/gateway";
import { BusinessReview, ReviewSummary } from "@/lib/integrations/google-business-profile/types";

export default function ReviewsPage() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [reviews, setReviews] = useState<BusinessReview[]>([]);
  const [summary, setSummary] = useState<ReviewSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isConfigured, setIsConfigured] = useState<boolean>(false);

  useEffect(() => {
    async function loadGoogleReviews() {
      try {
        const available = integrationGateway.isGoogleBusinessProfileAvailable();
        setIsConfigured(available);

        if (available) {
          const revs = await integrationGateway.getGoogleReviews();
          const sum = await integrationGateway.getGoogleReviewSummary();
          setReviews(revs);
          setSummary(sum);
        }
      } catch (err) {
        console.error("Failed to load Google Business Profile reviews:", err);
      } finally {
        setIsLoading(false);
      }
    }

    loadGoogleReviews();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E]">
      {/* 1. CINEMATIC LUXURY HERO */}
      <section className="relative h-[480px] lg:h-[540px] w-full flex flex-col justify-center items-center overflow-hidden border-b border-[#C89B3C]/20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=90"
            alt="Costa Rica luxury poolside lounge oceanfront"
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
            <MessageSquare className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{isEs ? "RESEÑAS DE HUÉSPEDES" : "GUEST EXPERIENCES"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F3]"
          >
            {isEs ? "Estancias Reales. Experiencias Reales." : "Real Stays. Real Experiences."}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-base sm:text-lg text-[#E8EFE9] max-w-2xl mx-auto leading-relaxed font-light"
          >
            {isEs
              ? "Descubra las vivencias de nuestros huéspedes distinguidos en las villas y residencias exclusivas de TicoTico."
              : "Discover honest impressions and guest stories from those who have experienced TicoTico in Costa Rica."}
          </motion.p>
        </Container>
      </section>

      {/* 2. LIVE GOOGLE RATING SUMMARY (WHEN CONFIGURED) */}
      {isConfigured && summary && (
        <Container className="-mt-10 relative z-20">
          <Card variant="light" className="p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#06352A] text-[#C89B3C] flex items-center justify-center font-serif text-3xl font-bold">
                {summary.averageRating}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#C89B3C] mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C89B3C]" />
                  ))}
                </div>
                <span className="text-xs text-[#5F6368] font-semibold">
                  {summary.totalReviewCount} {isEs ? "Reseñas Verificadas en Google Business" : "Verified Google Business Reviews"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#06352A] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-5 h-5 text-[#C89B3C]" />
              <span>{isEs ? "Integración Oficial de Google Business Profile" : "Official Google Business Integration"}</span>
            </div>
          </Card>
        </Container>
      )}

      {/* 3. REVIEWS GRID / UNAVAILABLE STATE */}
      <Section variant="cream" className="pt-12">
        <Container>
          {isLoading ? (
            <div className="py-20 text-center space-y-4">
              <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mx-auto" />
              <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Reseñas Verificadas..." : "Loading Verified Reviews..."}</p>
            </div>
          ) : !isConfigured || reviews.length === 0 ? (
            /* POLISHED EMPTY / UNAVAILABLE STATE */
            <Card variant="light" className="max-w-xl mx-auto p-12 text-center space-y-6 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[#06352A]/10 border border-[#C89B3C]/30 text-[#C89B3C] flex items-center justify-center mx-auto">
                <Compass className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C89B3C]">
                  {isEs ? "HISTORIAS DE HUÉSPEDES EN CAMINO" : "GUEST STORIES ARE COMING TOGETHER"}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#06352A]">
                  {isEs ? "Enclaves Privados de Hospitalidad" : "Private Enclaves of Exceptional Service"}
                </h3>
                <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                  {isEs
                    ? "Actualmente estamos sincronizando las opiniones de nuestros huéspedes verificados. Explore nuestras villas privadas y servicios de concierge mientras tanto."
                    : "We are currently curating verified guest impressions. Explore our private estates and bespoke experiences in the meantime."}
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/properties">
                  <Button variant="primary" size="md">
                    {isEs ? "EXPLORAR FINCAS" : "EXPLORE ESTATES"}
                  </Button>
                </Link>
                <Link href="/experiences">
                  <Button variant="outline" size="md" className="text-[#06352A] border-[#06352A]/30">
                    {isEs ? "DESCUBRIR EXPERIENCIAS" : "DISCOVER EXPERIENCES"}
                  </Button>
                </Link>
              </div>
            </Card>
          ) : (
            /* REVIEWS GRID */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((rev) => (
                <Card key={rev.id} variant="light" className="p-6 space-y-4 flex flex-col justify-between h-full shadow-sm hover:shadow-lg transition-all">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#C89B3C]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#C89B3C]" />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#5F6368] uppercase tracking-wider">{rev.createTime}</span>
                    </div>

                    {rev.comment && <p className="text-xs text-[#5F6368] font-light leading-relaxed italic">"{rev.comment}"</p>}
                  </div>

                  <div className="pt-4 border-t border-[#C89B3C]/15 flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-[#06352A]">{rev.author.displayName}</span>
                    <span className="text-[10px] text-[#C89B3C] font-semibold uppercase tracking-wider">Google Verified</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </div>
  );
}
