"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    // Lock scrolling while loading screen is active
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
    }, 1800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] bg-[#FAF8F3] flex flex-col items-center justify-center text-[#06352A] overflow-hidden select-none w-screen h-screen"
        >
          {/* Subtle Ambient Soft Glow */}
          <div className="absolute w-[36rem] h-[36rem] bg-[#C89B3C]/12 rounded-full blur-[150px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-6 px-6">
            {/* Official TicoTico Brand Logo with Subtle Breathing / Scale Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: [0.94, 1.02, 0.98, 1],
              }}
              transition={{
                duration: 1.6,
                ease: "easeInOut",
              }}
              className="flex items-center justify-center max-w-[280px] sm:max-w-[360px] md:max-w-[440px] px-4"
            >
              <img
                src="/images/ticotico-logo.png"
                alt="TicoTico Costa Rica Luxury Vacation Rentals"
                className="w-full h-auto object-contain drop-shadow-md"
              />
            </motion.div>

            {/* Minimal Elegant Gold Loading Line */}
            <div className="w-48 h-[2px] bg-[#06352A]/10 rounded-full overflow-hidden mt-4">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-r from-[#C89B3C] via-[#E5C875] to-[#C89B3C]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
