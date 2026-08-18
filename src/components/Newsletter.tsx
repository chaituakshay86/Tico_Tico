"use client";

import { useState } from "react";
import { Mail, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Newsletter() {
  const { lang, t } = useLanguage();
  const isEs = lang === "es";
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 bg-[#FAF8F3] relative overflow-hidden border-t border-[#C89B3C]/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-[#06352A] rounded-[32px] overflow-hidden border border-[#C89B3C]/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Premium Editorial Image */}
          <div className="lg:col-span-6 relative h-[380px] lg:h-auto overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85"
              alt="Champagne sunset terrace at luxury Costa Rica resort"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#06352A]/20 to-[#06352A]/90 lg:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06352A] via-[#06352A]/30 to-transparent lg:hidden" />
            
            <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 text-[#FAF8F3] space-y-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C89B3C] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
                {isEs ? "CÍRCULO PRIVADO DE SOCIOS" : "PRIVATE MEMBER CIRCLE"}
              </span>
              <p className="text-xs text-[#E8EFE9]/85 font-light leading-relaxed max-w-sm">
                {isEs
                  ? "Acceso prioritario a residencias recién añadidas, itinerarios de autor y privilegios exclusivos."
                  : "Priority access to newly curated estates, bespoke itineraries, and private member privileges."}
              </p>
            </div>
          </div>

          {/* Right Column: Editorial Newsletter Content & Form */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center text-[#FAF8F3] space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B4D3B] border border-[#C89B3C]/40 text-[10px] uppercase tracking-[0.24em] text-[#C89B3C] font-semibold">
                <Mail className="w-3.5 h-3.5" />
                <span>{isEs ? "EXCLUSIVAS E INSPIRACIÓN" : "EXCLUSIVES & INSPIRATION"}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF8F3] leading-tight">
                {isEs ? "Únase al Círculo Privado TicoTico" : "Join the TicoTico Private Circle"}
              </h2>

              <p className="text-sm text-[#E8EFE9]/85 leading-relaxed font-light">
                {isEs
                  ? "Reciba nuestro diario mensual de viajes con lanzamientos de fincas privadas, secretos locales y privilegios de reserva."
                  : "Receive our monthly travel journal featuring off-market villa unveils, local insider guides, and private reservation privileges."}
              </p>
            </motion.div>

            {submitted ? (
              <div className="inline-flex items-center gap-3 bg-[#0B4D3B] border border-[#C89B3C]/40 text-[#C89B3C] px-6 py-4 rounded-2xl text-xs uppercase tracking-[0.2em] font-bold animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 text-[#C89B3C]" />
                <span>{isEs ? "¡Bienvenido al Círculo Privado!" : "Welcome to the Private Circle!"}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isEs ? "Ingrese su correo electrónico..." : "Enter your email address..."}
                    className="flex-grow bg-[#0B4D3B]/80 border border-[#C89B3C]/35 focus:border-[#C89B3C] text-[#FAF8F3] px-5 py-4 rounded-xl text-xs focus:outline-none placeholder-[#E8EFE9]/60 transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-[#C89B3C] to-[#B0873E] hover:from-[#E5C875] hover:to-[#C89B3C] text-[#06352A] font-bold text-xs uppercase tracking-[0.24em] px-8 py-4 rounded-xl transition-all duration-300 shadow-xl hover:scale-105 shrink-0"
                  >
                    {isEs ? "SUSCRIBIRSE" : "SUBSCRIBE"}
                  </button>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#E8EFE9]/70">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                  <span>{isEs ? "Sin spam. Respetamos su privacidad en todo momento." : "Discreet communications. Unsubscribe at any time."}</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
