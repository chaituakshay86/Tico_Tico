"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Mail, Menu, X, Compass, Award, Calendar, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

import { generateLocalizedPath } from "@/lib/i18n";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("nav.home"), href: generateLocalizedPath("/", lang) },
    { name: t("nav.properties"), href: generateLocalizedPath("/properties", lang) },
    { name: t("nav.destinations"), href: generateLocalizedPath("/destinations", lang) },
    { name: t("nav.experiences"), href: generateLocalizedPath("/experiences", lang) },
    { name: t("nav.offers"), href: generateLocalizedPath("/offers", lang) },
    { name: t("nav.about"), href: generateLocalizedPath("/about", lang) },
    { name: t("nav.blog"), href: generateLocalizedPath("/blog", lang) },
    { name: t("nav.faq"), href: generateLocalizedPath("/faq", lang) },
    { name: t("nav.contact"), href: generateLocalizedPath("/contact", lang) },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#06352A]/95 backdrop-blur-xl py-3 border-b border-[#C89B3C]/25 shadow-2xl"
          : "bg-gradient-to-b from-[#06352A]/95 via-[#06352A]/70 to-transparent py-5"
      }`}
    >
      {/* Top micro bar for VIP phone line */}
      <div className="hidden lg:block border-b border-[#C89B3C]/20 pb-2 mb-3">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-xs tracking-wider text-[#E8EFE9]/90">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#C89B3C]" /> {t("header.concierge")}: +1 (800) 555-TICO
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#C89B3C]" /> reservations@ticoticocostarica.com
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#C89B3C] font-medium">
              <Award className="w-3.5 h-3.5" /> {t("header.award")} 2026
            </span>

            {/* Top Bar Language Selector */}
            <div className="flex items-center gap-1.5 border border-[#C89B3C]/35 rounded-full px-2.5 py-0.5 bg-[#06352A]/80">
              <Globe className="w-3 h-3 text-[#C89B3C]" />
              <button
                onClick={() => setLang("en")}
                className={`text-[11px] font-semibold transition-colors ${
                  lang === "en" ? "text-[#C89B3C]" : "text-[#E8EFE9]/70 hover:text-white"
                }`}
              >
                EN
              </button>
              <span className="text-[#C89B3C]/40 text-xs">|</span>
              <button
                onClick={() => setLang("es")}
                className={`text-[11px] font-semibold transition-colors ${
                  lang === "es" ? "text-[#C89B3C]" : "text-[#E8EFE9]/70 hover:text-white"
                }`}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center focus:outline-none py-1">
          <img
            src="/images/ticotico-logo.png"
            alt="TicoTico Costa Rica Luxury Vacation Rentals"
            className="h-10 sm:h-12 w-auto object-contain brightness-0 invert filter transition-opacity group-hover:opacity-90"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest font-medium text-[#FAF8F3]/90 hover:text-[#C89B3C] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C89B3C] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Buttons & Desktop Language Switcher */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="xl:hidden flex items-center gap-1 border border-[#C89B3C]/35 rounded-full px-2 py-1 bg-[#06352A]">
            <button
              onClick={() => setLang("en")}
              className={`text-xs px-1.5 py-0.5 font-bold rounded ${
                lang === "en" ? "bg-[#C89B3C] text-[#06352A]" : "text-[#FAF8F3]/80"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("es")}
              className={`text-xs px-1.5 py-0.5 font-bold rounded ${
                lang === "es" ? "bg-[#C89B3C] text-[#06352A]" : "text-[#FAF8F3]/80"
              }`}
            >
              ES
            </button>
          </div>

          <Link
            href="/login"
            className="text-xs uppercase tracking-widest font-medium text-[#C89B3C] hover:text-white transition-colors border border-[#C89B3C]/40 px-4 py-2.5 rounded-full"
          >
            {lang === "es" ? "ACCESO VIP" : "SIGN IN"}
          </Link>

          <Link
            href="/properties"
            className="flex items-center gap-2 bg-gradient-to-r from-[#C89B3C] to-[#B0873E] hover:from-[#E5C875] hover:to-[#C89B3C] text-[#06352A] font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-[#C89B3C]/20 hover:scale-105"
          >
            <Calendar className="w-4 h-4" /> {t("header.reserve")}
          </Link>
        </div>

        {/* Mobile Controls (Menu + Lang) */}
        <div className="xl:hidden flex items-center gap-3">
          <div className="flex items-center gap-1 border border-[#C89B3C]/40 rounded-full px-2 py-1 bg-[#06352A]">
            <button
              onClick={() => setLang("en")}
              className={`text-xs font-bold px-1.5 py-0.5 rounded transition-colors ${
                lang === "en" ? "bg-[#C89B3C] text-[#06352A]" : "text-[#FAF8F3]/80"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("es")}
              className={`text-xs font-bold px-1.5 py-0.5 rounded transition-colors ${
                lang === "es" ? "bg-[#C89B3C] text-[#06352A]" : "text-[#FAF8F3]/80"
              }`}
            >
              ES
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#FAF8F3] hover:text-[#C89B3C] focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[70px] bg-[#06352A]/98 backdrop-blur-2xl z-40 border-t border-[#C89B3C]/25 p-8 flex flex-col justify-between animate-in fade-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-serif tracking-widest text-[#FAF8F3] hover:text-[#C89B3C] transition-colors py-2 border-b border-[#C89B3C]/20"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-6">
            <Link
              href="/properties"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center bg-[#C89B3C] text-[#06352A] font-bold text-sm uppercase tracking-widest py-4 rounded-full shadow-lg"
            >
              {t("header.reserve_villa_now")}
            </Link>
            <div className="text-center text-xs text-[#E8EFE9]/80 mt-1">
              VIP Desk: +1 (800) 555-TICO
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
