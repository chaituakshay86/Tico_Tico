"use client";

import { useState } from "react";
import { Search, Calendar, Users, MapPin, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function BookingSearch() {
  const router = useRouter();
  const { t } = useLanguage();
  const [destination, setDestination] = useState("all");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/properties?destination=${destination}&guests=${guests}&checkIn=${checkIn}&checkOut=${checkOut}`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 -mt-16 sm:-mt-20 relative z-30">
      <div className="bg-[#06352A]/95 p-6 md:p-8 rounded-[24px] shadow-2xl border border-[#C89B3C]/35 backdrop-blur-2xl text-[#FAF8F3]">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-4 h-4 text-[#C89B3C]" />
          <span className="text-xs uppercase tracking-widest text-[#C89B3C] font-semibold">
            {t("search.badge")}
          </span>
        </div>

        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
          {/* Destination Selector */}
          <div className="space-y-1 bg-[#0B4D3B]/70 p-3 rounded-2xl border border-[#C89B3C]/20 hover:border-[#C89B3C]/60 transition-colors">
            <label className="text-[10px] uppercase tracking-wider text-[#E8EFE9]/80 font-medium flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" /> {t("search.destination")}
            </label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-transparent text-[#FAF8F3] text-xs sm:text-sm focus:outline-none cursor-pointer font-serif tracking-wide"
            >
              <option value="all" className="bg-[#06352A] text-[#FAF8F3]">{t("search.all_destinations")}</option>
              <option value="papagayo" className="bg-[#06352A] text-[#FAF8F3]">Peninsula Papagayo</option>
              <option value="manuel-antonio" className="bg-[#06352A] text-[#FAF8F3]">Manuel Antonio</option>
              <option value="arenal" className="bg-[#06352A] text-[#FAF8F3]">Arenal Volcano</option>
              <option value="santa-teresa" className="bg-[#06352A] text-[#FAF8F3]">Santa Teresa</option>
              <option value="nosara" className="bg-[#06352A] text-[#FAF8F3]">Nosara & Guiones</option>
              <option value="tamarindo" className="bg-[#06352A] text-[#FAF8F3]">Tamarindo Bay</option>
            </select>
          </div>

          {/* Check-In Date */}
          <div className="space-y-1 bg-[#0B4D3B]/70 p-3 rounded-2xl border border-[#C89B3C]/20 hover:border-[#C89B3C]/60 transition-colors">
            <label className="text-[10px] uppercase tracking-wider text-[#E8EFE9]/80 font-medium flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" /> {t("search.check_in")}
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent text-[#FAF8F3] text-xs focus:outline-none font-sans"
            />
          </div>

          {/* Check-Out Date */}
          <div className="space-y-1 bg-[#0B4D3B]/70 p-3 rounded-2xl border border-[#C89B3C]/20 hover:border-[#C89B3C]/60 transition-colors">
            <label className="text-[10px] uppercase tracking-wider text-[#E8EFE9]/80 font-medium flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" /> {t("search.check_out")}
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-[#FAF8F3] text-xs focus:outline-none font-sans"
            />
          </div>

          {/* Guests Count */}
          <div className="space-y-1 bg-[#0B4D3B]/70 p-3 rounded-2xl border border-[#C89B3C]/20 hover:border-[#C89B3C]/60 transition-colors">
            <label className="text-[10px] uppercase tracking-wider text-[#E8EFE9]/80 font-medium flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#C89B3C]" /> {t("search.guests")}
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-transparent text-[#FAF8F3] text-xs focus:outline-none cursor-pointer font-sans"
            >
              <option value="2" className="bg-[#06352A]">{t("search.guests_couples")}</option>
              <option value="4" className="bg-[#06352A]">{t("search.guests_family")}</option>
              <option value="8" className="bg-[#06352A]">{t("search.guests_large")}</option>
            </select>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="w-full h-full bg-gradient-to-r from-[#C89B3C] to-[#B0873E] hover:from-[#E5C875] hover:to-[#C89B3C] text-[#06352A] font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#C89B3C]/20 hover:scale-[1.02]"
          >
            <Search className="w-4 h-4" /> <span>{t("search.submit")}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
