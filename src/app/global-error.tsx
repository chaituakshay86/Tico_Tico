"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error caught:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF8F3] text-[#1E1E1E] flex flex-col justify-between font-sans antialiased">
        <div className="w-full h-1.5 bg-gradient-to-r from-[#06352A] via-[#C89B3C] to-[#06352A]" />

        <main className="flex-1 flex items-center justify-center px-6 py-20 relative overflow-hidden">
          <div className="max-w-xl mx-auto text-center space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto text-red-600 shadow-sm">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-red-700">
                SYSTEM EXCEPTION
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#06352A]">
                Sanctuary Service Unavailable
              </h1>
              <p className="text-xs sm:text-sm text-[#5F6368] font-light max-w-md mx-auto leading-relaxed">
                A critical system interruption occurred. Our engineering team is restoring service. Please refresh or navigate home.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => reset()}
                className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-[#C89B3C]" />
                <span>TRY AGAIN</span>
              </button>

              <a
                href="/"
                className="bg-[#FFFFFF] hover:bg-[#FAF8F3] border border-[#C89B3C]/40 text-[#06352A] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-sm inline-flex items-center gap-2"
              >
                <Home className="w-4 h-4 text-[#C89B3C]" />
                <span>GO TO HOMEPAGE</span>
              </a>
            </div>
          </div>
        </main>

        <footer className="py-6 border-t border-[#C89B3C]/15 text-center text-xs text-[#5F6368]">
          <p>© {new Date().getFullYear()} TicoTico Costa Rica. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
