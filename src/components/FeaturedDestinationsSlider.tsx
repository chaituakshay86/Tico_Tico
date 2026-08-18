"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, MapPin } from "lucide-react";
import { DESTINATIONS, Destination } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";

export default function FeaturedDestinationsSlider() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isHovered, setIsHovered] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const maxIndex = Math.max(0, DESTINATIONS.length - itemsPerPage);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  }, [maxIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  // Auto-slide every 6 seconds, paused when hovered
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    } else if (touchEndX.current - touchStartX.current > 50) {
      prevSlide();
    }
  };

  return (
    <div
      className="relative w-full py-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slider Window */}
      <div
        className="w-full overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
          }}
        >
          {DESTINATIONS.map((dest: Destination) => (
            <div
              key={dest.id}
              className="flex-shrink-0 px-3 md:px-4"
              style={{ width: `${100 / itemsPerPage}%` }}
            >
              <Link
                href={`/destinations#${dest.slug}`}
                className="group relative flex h-[440px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#C89B3C]/20 bg-[#FFFFFF] p-6 shadow-md transition-all duration-500 hover:-translate-y-2 hover:border-[#C89B3C]/50 hover:shadow-2xl hover:shadow-[#0B4D3B]/10 block"
              >
                {/* Background Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/95 via-[#06352A]/40 to-transparent" />
                </div>

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF8F3] backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-[#C89B3C]" />
                    {dest.propertiesCount} {isEs ? "fincas" : "residences"}
                  </span>
                </div>

                {/* Bottom Overlay Content */}
                <div className="relative z-10 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C89B3C]">
                    {isEs && dest.vibeEs ? dest.vibeEs : dest.vibe}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#FAF8F3] transition-colors group-hover:text-[#C89B3C]">
                    {dest.name}
                  </h3>
                  <p className="line-clamp-2 text-xs font-light leading-relaxed text-[#E8EFE9]/90">
                    {isEs && dest.taglineEs ? dest.taglineEs : dest.tagline}
                  </p>

                  <div className="flex items-center justify-between border-t border-[#C89B3C]/20 pt-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C89B3C] group-hover:text-[#FAF8F3]">
                    <span>{isEs ? "EXPLORAR DESTINO" : "EXPLORE DESTINATION"}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls: Dots & Arrow Buttons */}
      <div className="mt-10 flex items-center justify-between px-2">
        {/* Pagination Dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? "w-8 bg-[#06352A]"
                  : "w-2.5 bg-[#C89B3C]/40 hover:bg-[#C89B3C]"
              }`}
              aria-label={`Go to destination slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrow Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B3C]/40 bg-white text-[#06352A] shadow-md transition-all duration-300 hover:border-[#06352A] hover:bg-[#06352A] hover:text-white"
            aria-label="Previous destination"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B3C]/40 bg-white text-[#06352A] shadow-md transition-all duration-300 hover:border-[#06352A] hover:bg-[#06352A] hover:text-white"
            aria-label="Next destination"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
