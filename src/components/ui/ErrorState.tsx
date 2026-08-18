"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  actionLabel?: string;
  homeHref?: string;
  fullPage?: boolean;
}

export function ErrorState({
  title = "Unable to Load Sanctuary Data",
  message = "We encountered a temporary interruption while loading this section. Our concierge support team has been notified. Please try refreshing.",
  onRetry,
  actionLabel = "TRY AGAIN",
  homeHref = "/",
  fullPage = false,
}: ErrorStateProps) {
  const content = (
    <div className="bg-[#FFFFFF] p-8 sm:p-12 rounded-[28px] border border-red-200 shadow-sm text-center max-w-xl mx-auto my-8 space-y-6">
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto text-red-600 shadow-sm">
        <AlertCircle className="w-8 h-8 text-red-600" />
      </div>

      {/* Message */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-red-700">
          TEMPORARY INTERRUPTION
        </span>
        <h3 className="font-serif text-2xl font-bold text-[#06352A]">
          {title}
        </h3>
        <p className="text-xs text-[#5F6368] font-light leading-relaxed max-w-md mx-auto">
          {message}
        </p>
      </div>

      {/* Buttons */}
      <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-7 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
          >
            <RefreshCw className="w-4 h-4 text-[#C89B3C]" />
            <span>{actionLabel}</span>
          </button>
        )}

        <Link
          href={homeHref}
          className="bg-[#FAF8F3] hover:bg-[#F3EFE6] border border-[#C89B3C]/40 text-[#06352A] font-bold text-xs uppercase tracking-[0.2em] px-7 py-3.5 rounded-xl transition-all shadow-sm inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
        >
          <Home className="w-4 h-4 text-[#C89B3C]" />
          <span>RETURN HOME</span>
        </Link>
      </div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F3] p-6">
        {content}
      </div>
    );
  }

  return content;
}
