"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Mail,
  Phone,
  MapPin,
  Globe,
  Award,
  ShieldCheck,
  CheckCircle2,
  X,
  FileText,
  Lock,
  Share2
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { generateLocalizedPath } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const { lang, setLang, t } = useLanguage();
  const isEs = lang === "es";

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Legal Policy Modal State
  const [activeLegalModal, setActiveLegalModal] = useState<"privacy" | "terms" | "booking" | "cancellation" | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes("@")) {
      setNewsletterSuccess(true);
    }
  };

  return (
    <footer className="bg-[#06352A] text-[#E8EFE9]/90 border-t border-[#C89B3C]/20 pt-20 pb-12 relative overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0B4D3B]/30 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Column 1 & 2: Brand Story & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block group">
              <img
                src="/images/ticotico-logo.png"
                alt="TicoTico Costa Rica Luxury Vacation Rentals"
                className="h-12 sm:h-14 w-auto object-contain brightness-0 invert filter transition-opacity group-hover:opacity-90"
              />
            </Link>

            <p className="text-sm leading-relaxed text-[#E8EFE9]/80 max-w-md font-light">
              {isEs
                ? "TicoTico selecciona las residencias privadas más refinadas de Costa Rica. Combinamos arquitectura contemporánea con la biodiversidad autóctona del país."
                : "TicoTico curates Costa Rica's most refined private sanctuaries. We harmonize modern clifftop architecture with untamed biodiversity and 5-star hospitality."}
            </p>

            {/* Newsletter Form */}
            <div className="pt-2">
              <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89B3C] mb-3">
                {isEs ? "UNIRSE AL CÍRCULO PRIVADO" : "JOIN THE PRIVATE CIRCLE"}
              </h5>
              {newsletterSuccess ? (
                <div className="bg-[#0B4D3B]/80 border border-[#C89B3C]/40 p-4 rounded-xl text-xs text-[#FAF8F3] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0" />
                  <span>{isEs ? "Gracias por unirse al Círculo Privado de TicoTico." : "Thank you for joining the TicoTico Private Circle."}</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2 max-w-md">
                  <input
                    type="email"
                    required
                    placeholder={isEs ? "Su correo electrónico..." : "Enter your email..."}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-[#0B4D3B]/60 border border-[#C89B3C]/30 rounded-xl px-4 py-3 text-xs text-[#FAF8F3] placeholder-[#E8EFE9]/50 focus:outline-none focus:border-[#C89B3C] w-full"
                  />
                  <button
                    type="submit"
                    className="bg-[#C89B3C] hover:bg-[#E5C875] text-[#06352A] font-bold text-xs uppercase tracking-[0.16em] px-5 py-3 rounded-xl transition-all whitespace-nowrap shadow-md"
                  >
                    {isEs ? "UNIRSE" : "SUBSCRIBE"}
                  </button>
                </form>
              )}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-3 text-[#C89B3C] pt-1">
              <div className="flex items-center gap-1.5 text-xs border border-[#C89B3C]/30 px-3 py-1.5 rounded-full bg-[#0B4D3B]/60">
                <Award className="w-3.5 h-3.5" />
                <span>{isEs ? "Reserva Directa Garantizada" : "Best Direct Guarantee"}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs border border-[#C89B3C]/30 px-3 py-1.5 rounded-full bg-[#0B4D3B]/60">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{isEs ? "Helicópteros Privados" : "Helicopter Access"}</span>
              </div>
            </div>
          </div>

          {/* Column 3: Navigation Links */}
          <div>
            <h4 className="font-serif text-lg text-[#FAF8F3] font-semibold mb-6 tracking-wide border-l-2 border-[#C89B3C] pl-3">
              {isEs ? "Navegación Principal" : "Explore"}
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: isEs ? "Inicio" : "Home", href: generateLocalizedPath("/", lang) },
                { name: isEs ? "Fincas Privadas" : "Properties", href: generateLocalizedPath("/properties", lang) },
                { name: isEs ? "Destinos" : "Destinations", href: generateLocalizedPath("/destinations", lang) },
                { name: isEs ? "Experiencias" : "Experiences", href: generateLocalizedPath("/experiences", lang) },
                { name: isEs ? "Ofertas VIP" : "Offers", href: generateLocalizedPath("/offers", lang) },
                { name: isEs ? "Sobre Nosotros" : "About Us", href: generateLocalizedPath("/about", lang) },
                { name: isEs ? "Revista & Blog" : "Blog", href: generateLocalizedPath("/blog", lang) },
                { name: isEs ? "Preguntas Frecuentes" : "FAQ", href: generateLocalizedPath("/faq", lang) },
                { name: isEs ? "Contacto Concierge" : "Contact", href: generateLocalizedPath("/contact", lang) },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#C89B3C] transition-colors text-[#E8EFE9]/85">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Featured Estates Links */}
          <div>
            <h4 className="font-serif text-lg text-[#FAF8F3] font-semibold mb-6 tracking-wide border-l-2 border-[#C89B3C] pl-3">
              {isEs ? "Fincas Destacadas" : "Featured Estates"}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/properties/villa-pacifica-estate" className="hover:text-[#C89B3C] transition-colors text-[#E8EFE9]/85">
                  Villa Pacifica Estate
                </Link>
              </li>
              <li>
                <Link href="/properties/casa-horizon-rainforest" className="hover:text-[#C89B3C] transition-colors text-[#E8EFE9]/85">
                  Casa Horizonte
                </Link>
              </li>
              <li>
                <Link href="/properties/arenal-volcano-estate" className="hover:text-[#C89B3C] transition-colors text-[#E8EFE9]/85">
                  Arenal Private Reserve
                </Link>
              </li>
              <li>
                <Link href="/properties/santa-teresa-ocean-villa" className="hover:text-[#C89B3C] transition-colors text-[#E8EFE9]/85">
                  Santa Teresa Ocean Residence
                </Link>
              </li>
              <li>
                <Link href="/properties/papagayo-crown-villa" className="hover:text-[#C89B3C] transition-colors text-[#E8EFE9]/85">
                  Papagayo Crown Villa
                </Link>
              </li>
              <li>
                <Link href="/destinations#papagayo" className="hover:text-[#C89B3C] transition-colors text-[#E8EFE9]/85">
                  Peninsula Papagayo
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: VIP Contact & Social Links */}
          <div>
            <h4 className="font-serif text-lg text-[#FAF8F3] font-semibold mb-6 tracking-wide border-l-2 border-[#C89B3C] pl-3">
              {isEs ? "Contacto Concierge VIP" : "VIP Concierge Contact"}
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C89B3C] mt-1 flex-shrink-0" />
                <span className="text-[#E8EFE9]/85">Papagayo Marina Center, Suite 402, Guanacaste, Costa Rica</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C89B3C] flex-shrink-0" />
                <a href="tel:+18005558426" className="hover:text-[#C89B3C] transition-colors font-medium">
                  +1 (800) 555-TICO
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C89B3C] flex-shrink-0" />
                <a href="mailto:concierge@ticoticocostarica.com" className="hover:text-[#C89B3C] transition-colors font-medium">
                  concierge@ticoticocostarica.com
                </a>
              </li>
            </ul>

            {/* Social Links Icons */}
            <div className="pt-4 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
                {isEs ? "SÍGANOS & CONCIERGE" : "CONNECT WITH US"}
              </span>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-[#C89B3C]/40 flex items-center justify-center text-[#FAF8F3] hover:border-[#C89B3C] hover:text-[#C89B3C] hover:bg-[#0B4D3B] transition-all cursor-pointer"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-[#C89B3C]/40 flex items-center justify-center text-[#FAF8F3] hover:border-[#C89B3C] hover:text-[#C89B3C] hover:bg-[#0B4D3B] transition-all cursor-pointer"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-[#C89B3C]/40 flex items-center justify-center text-[#FAF8F3] hover:border-[#C89B3C] hover:text-[#C89B3C] hover:bg-[#0B4D3B] transition-all cursor-pointer"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                </a>
                <a
                  href="https://wa.me/18005558426?text=Hello%20TicoTico%20Concierge,%0A%0AI%20am%20interested%20in%20reserving%20a%20private%20estate%20in%20Costa%20Rica.%20Please%20assist%20me."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-[#C89B3C]/40 flex items-center justify-center text-[#FAF8F3] hover:border-[#C89B3C] hover:text-[#C89B3C] hover:bg-emerald-800 transition-all cursor-pointer"
                  aria-label="WhatsApp Concierge"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.16 4.237 4.233-1.109z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Toolbar: Copyright, Language Switcher & Legal Modals */}
        <div className="border-t border-[#C89B3C]/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-[#E8EFE9]/70 gap-4">
          <p>© {new Date().getFullYear()} TicoTico Costa Rica. {isEs ? "Todos los derechos reservados." : "All rights reserved."}</p>

          {/* Functional Language Switcher in Footer */}
          <div className="flex items-center gap-2 bg-[#0B4D3B]/60 px-3 py-1.5 rounded-full border border-[#C89B3C]/30 text-xs">
            <Globe className="w-3.5 h-3.5 text-[#C89B3C]" />
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`font-semibold px-2 py-0.5 rounded transition-colors ${lang === "en" ? "bg-[#C89B3C] text-[#06352A]" : "hover:text-[#C89B3C]"}`}
            >
              EN
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setLang("es")}
              className={`font-semibold px-2 py-0.5 rounded transition-colors ${lang === "es" ? "bg-[#C89B3C] text-[#06352A]" : "hover:text-[#C89B3C]"}`}
            >
              ES
            </button>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap gap-4 text-xs">
            <button
              type="button"
              onClick={() => setActiveLegalModal("privacy")}
              className="hover:text-[#C89B3C] transition-colors cursor-pointer"
            >
              {isEs ? "Política de Privacidad" : "Privacy Policy"}
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalModal("terms")}
              className="hover:text-[#C89B3C] transition-colors cursor-pointer"
            >
              {isEs ? "Términos y Condiciones" : "Terms & Conditions"}
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalModal("booking")}
              className="hover:text-[#C89B3C] transition-colors cursor-pointer"
            >
              {isEs ? "Política de Reserva" : "Booking Policy"}
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalModal("cancellation")}
              className="hover:text-[#C89B3C] transition-colors cursor-pointer"
            >
              {isEs ? "Política de Cancelación" : "Cancellation Policy"}
            </button>
          </div>
        </div>
      </div>

      {/* LEGAL POLICY MODALS */}
      <AnimatePresence>
        {activeLegalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveLegalModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF8F3] text-[#1E1E1E] max-w-2xl w-full rounded-[28px] p-8 border border-[#C89B3C]/30 shadow-2xl relative space-y-4"
            >
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#06352A] text-[#FAF8F3] flex items-center justify-center hover:bg-[#C89B3C] hover:text-[#06352A] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
                <FileText className="w-4 h-4 text-[#C89B3C]" />
                <span>LEGAL & COMPLIANCE</span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-[#06352A]">
                {activeLegalModal === "privacy" && (isEs ? "Política de Privacidad" : "Privacy Policy")}
                {activeLegalModal === "terms" && (isEs ? "Términos y Condiciones" : "Terms & Conditions")}
                {activeLegalModal === "booking" && (isEs ? "Política de Reserva VIP" : "VIP Booking Policy")}
                {activeLegalModal === "cancellation" && (isEs ? "Política de Cancelación" : "Cancellation Policy")}
              </h3>

              <div className="text-xs text-[#5F6368] space-y-3 leading-relaxed max-h-80 overflow-y-auto pr-2">
                {activeLegalModal === "privacy" && (
                  <p>
                    TicoTico Costa Rica operates under strict client NDA and privacy confidentiality protocols. We protect guest personal information, travel itineraries, flight logs, and booking details with 256-bit encryption. We never disclose guest identities or party lists to third parties without explicit authorization.
                  </p>
                )}
                {activeLegalModal === "terms" && (
                  <p>
                    All reservations made through TicoTico luxury estate platform are subject to direct estate host verification. Guests agree to comply with environmental protection guidelines in Costa Rican nature reserves, quiet hours, and maximum occupancy limits specified per property contract.
                  </p>
                )}
                {activeLegalModal === "booking" && (
                  <p>
                    Direct bookings require a 50% reservation deposit to lock in estate dates. The remaining balance is due 30 days prior to arrival. All bookings include complimentary 24/7 personal concierge host management, airport transfers, and chef itinerary coordination.
                  </p>
                )}
                {activeLegalModal === "cancellation" && (
                  <p>
                    Cancellations made more than 60 days prior to arrival receive a 100% refund (minus bank processing fee). Cancellations made between 30 and 60 days receive a 50% credit valid for 12 months. Flexible hurricane & weather protection guarantees apply to all Papagayo and Manuel Antonio estates.
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#C89B3C]/20 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveLegalModal(null)}
                  className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.18em] px-6 py-3 rounded-xl transition-all"
                >
                  CLOSE WINDOW
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
