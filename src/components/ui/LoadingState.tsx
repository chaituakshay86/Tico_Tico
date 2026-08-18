"use client";

import React from "react";
import { Loader2, Sparkles } from "lucide-react";

interface LoadingStateProps {
  message?: string;
  submessage?: string;
  fullPage?: boolean;
}

export function LoadingState({
  message = "Loading Sanctuary Details...",
  submessage = "Preparing your Costa Rica luxury experience",
  fullPage = false,
}: LoadingStateProps) {
  const content = (
    <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
      {/* Animated Spinner Icon */}
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-[#06352A]/10 border border-[#C89B3C]/30 flex items-center justify-center text-[#06352A]">
          <Loader2 className="w-8 h-8 text-[#C89B3C] animate-spin" />
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#06352A] flex items-center justify-center text-[#C89B3C] border border-[#C89B3C]">
          <Sparkles className="w-3 h-3" />
        </div>
      </div>

      <div className="space-y-1">
        <h4 className="font-serif text-lg font-bold text-[#06352A] tracking-wide">
          {message}
        </h4>
        {submessage && (
          <p className="text-xs text-[#5F6368] font-light max-w-sm">
            {submessage}
          </p>
        )}
      </div>

      {/* Subtle Progress Bar */}
      <div className="w-36 h-[2px] bg-[#06352A]/10 rounded-full overflow-hidden mt-2">
        <div className="w-full h-full bg-gradient-to-r from-[#C89B3C] via-[#E5C875] to-[#C89B3C] animate-pulse" />
      </div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F3]">
        {content}
      </div>
    );
  }

  return content;
}
