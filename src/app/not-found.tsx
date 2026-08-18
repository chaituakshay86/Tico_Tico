"use client";

import Link from "next/link";
import { Compass, Home, Sparkles, ArrowLeft, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E1E1E] flex flex-col justify-between selection:bg-[#C89B3C] selection:text-[#06352A]">
      {/* Top Banner Accent */}
      <div className="w-full h-1.5 bg-gradient-to-r from-[#06352A] via-[#C89B3C] to-[#06352A]" />

      {/* Main 404 Hero Section */}
      <main className="flex-1 flex items-center justify-center px-6 py-20 relative overflow-hidden">
        {/* Subtle Ambient Background Lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-[#C89B3C]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10 space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C89B3C] shadow-md"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>404 • SANCTUARY NOT FOUND</span>
          </motion.div>

          {/* Large Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-4"
          >
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-[#06352A]">
              Lost in Paradise
            </h1>
            <p className="text-base sm:text-lg text-[#5F6368] font-light max-w-xl mx-auto leading-relaxed">
              The private sanctuary or page you are looking for has moved, been renamed, or rests in another unmapped corner of Costa Rica.
            </p>
          </motion.div>

          {/* Visual Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative h-64 sm:h-72 rounded-[28px] overflow-hidden border border-[#C89B3C]/30 shadow-2xl max-w-2xl mx-auto group"
          >
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85"
              alt="Secluded Costa Rica Pacific rainforest sanctuary"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/90 via-[#06352A]/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left text-[#FAF8F3] space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C89B3C]">
                TICOTICO PRIVATE ESTATES
              </span>
              <h3 className="font-serif text-xl font-bold">
                Let Us Guide You Back to Luxury
              </h3>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/"
              className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-lg inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
            >
              <Home className="w-4 h-4 text-[#C89B3C]" />
              <span>RETURN HOME</span>
            </Link>

            <Link
              href="/properties"
              className="bg-[#FFFFFF] hover:bg-[#FAF8F3] border border-[#C89B3C]/40 text-[#06352A] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-md inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
            >
              <Compass className="w-4 h-4 text-[#C89B3C]" />
              <span>EXPLORE PROPERTIES</span>
            </Link>
          </motion.div>
        </div>
      </main>

      {/* Footer minimal info */}
      <footer className="py-6 border-t border-[#C89B3C]/15 text-center text-xs text-[#5F6368]">
        <p>© {new Date().getFullYear()} TicoTico Costa Rica. All rights reserved.</p>
      </footer>
    </div>
  );
}
