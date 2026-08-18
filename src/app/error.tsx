"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to monitoring service internally without exposing details to user
    console.error("App error boundary caught error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E1E1E] flex flex-col justify-between selection:bg-[#C89B3C] selection:text-[#06352A]">
      <div className="w-full h-1.5 bg-gradient-to-r from-[#06352A] via-[#C89B3C] to-[#06352A]" />

      <main className="flex-1 flex items-center justify-center px-6 py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-red-500/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-2xl mx-auto text-center relative z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-red-700 shadow-sm"
          >
            <AlertCircle className="w-3.5 h-3.5 text-red-600" />
            <span>TEMPORARY SYSTEM INTERRUPTION</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-4"
          >
            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#06352A]">
              An Unexpected Interruption Occurred
            </h1>
            <p className="text-sm sm:text-base text-[#5F6368] font-light max-w-lg mx-auto leading-relaxed">
              Our concierge technical team has been notified. Please attempt to refresh the sanctuary or return to the main homepage.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-[#FFFFFF] p-8 rounded-[28px] border border-[#C89B3C]/20 shadow-md space-y-4 text-left max-w-md mx-auto"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#06352A] flex items-center justify-center text-[#C89B3C]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-[#06352A]">
                  TicoTico VIP Support
                </h4>
                <p className="text-xs text-[#5F6368]">
                  Need immediate assistance? Our 24/7 concierge is standing by.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => reset()}
              className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-lg inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#C89B3C]" />
              <span>RELOAD SANCTUARY</span>
            </button>

            <Link
              href="/"
              className="bg-[#FFFFFF] hover:bg-[#FAF8F3] border border-[#C89B3C]/40 text-[#06352A] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-md inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
            >
              <Home className="w-4 h-4 text-[#C89B3C]" />
              <span>RETURN HOME</span>
            </Link>
          </motion.div>
        </div>
      </main>

      <footer className="py-6 border-t border-[#C89B3C]/15 text-center text-xs text-[#5F6368]">
        <p>© {new Date().getFullYear()} TicoTico Costa Rica. All rights reserved.</p>
      </footer>
    </div>
  );
}
