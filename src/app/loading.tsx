"use client";

import { motion } from "framer-motion";

export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center text-[#06352A] overflow-hidden select-none">
      {/* Subtle Ambient Soft Glow */}
      <div className="absolute w-[36rem] h-[36rem] bg-[#C89B3C]/12 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-6 px-6">
        {/* Official TicoTico Brand Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="flex items-center justify-center max-w-[280px] sm:max-w-[360px] md:max-w-[400px] px-4"
        >
          <img
            src="/images/ticotico-logo.png"
            alt="TicoTico Costa Rica Luxury Vacation Rentals"
            className="w-full h-auto object-contain drop-shadow-md"
          />
        </motion.div>

        {/* Minimal Gold Progress Shimmer */}
        <div className="w-48 h-[2px] bg-[#06352A]/10 rounded-full overflow-hidden mt-4">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full bg-gradient-to-r from-[#C89B3C] via-[#E5C875] to-[#C89B3C]"
          />
        </div>

        <p className="text-[11px] uppercase tracking-[0.24em] font-bold text-[#C89B3C] pt-2">
          PREPARING YOUR SANCTUARY...
        </p>
      </div>
    </div>
  );
}
