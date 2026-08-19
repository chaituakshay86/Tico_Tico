"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const PRELOADER_SESSION_KEY = "ticotico-preloader-seen";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setIsMounted(true);

    if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY)) {
      setIsLoading(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const startedAt = performance.now();
    const minimumDuration = prefersReducedMotion ? 0 : 650;
    let hasFinished = false;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    document.body.style.overflow = "hidden";

    const finish = () => {
      if (hasFinished) return;
      hasFinished = true;

      const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt));
      finishTimer = setTimeout(() => {
        window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "true");
        setIsLoading(false);
        document.body.style.overflow = previousOverflow;
      }, remaining);
    };

    const maximumTimer = setTimeout(finish, 1500);

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      clearTimeout(maximumTimer);
      if (finishTimer) clearTimeout(finishTimer);
      window.removeEventListener("load", finish);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion]);

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: prefersReducedMotion ? 0.15 : 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex h-dvh w-full select-none flex-col items-center justify-center overflow-hidden bg-[#FAF8F3] text-[#06352A]"
        >
          <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: 1,
                scale: prefersReducedMotion ? 1 : [0.96, 1.015, 1],
              }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 1.05,
                ease: "easeInOut",
              }}
              className="flex w-[min(76vw,22rem)] items-center justify-center"
            >
              <img
                src="/images/ticotico-logo.png"
                alt="TicoTico Costa Rica Luxury Vacation Rentals"
                className="w-full h-auto object-contain drop-shadow-md"
              />
            </motion.div>

            <div className="mt-8 h-px w-40 overflow-hidden rounded-full bg-[#06352A]/10" aria-hidden="true">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: prefersReducedMotion ? "0%" : "100%" }}
                transition={{ duration: prefersReducedMotion ? 0.15 : 1.35, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-[#C89B3C] via-[#E5C875] to-[#C89B3C]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
