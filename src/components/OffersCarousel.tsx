"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import OfferCard from "@/components/OfferCard";
import { Offer } from "@/data/mockData";

interface OffersCarouselProps {
  offers: Offer[];
  onClaimOffer?: (offer: Offer) => void;
}

export default function OffersCarousel({ offers, onClaimOffer }: OffersCarouselProps) {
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

  const maxIndex = Math.max(0, offers.length - itemsPerPage);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  // Auto slide 6s with pause on hover
  useEffect(() => {
    if (isHovered || maxIndex <= 0) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(interval);
  }, [currentIndex, isHovered, maxIndex]);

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
      className="relative w-full overflow-hidden py-4"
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
          className="flex transition-transform duration-700 ease-out py-4"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
          }}
        >
          {offers.map((offer, index) => {
            const isActive = index >= currentIndex && index < currentIndex + itemsPerPage;
            return (
              <div
                key={offer.id}
                className="flex-shrink-0 px-3 md:px-4 transition-all duration-500"
                style={{
                  width: `${100 / itemsPerPage}%`,
                  transform: isActive ? "scale(1)" : "scale(0.96)",
                  opacity: isActive ? 1 : 0.75,
                }}
              >
                <OfferCard offer={offer} onClaimOffer={onClaimOffer} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="mt-8 flex items-center justify-between px-4">
        {/* Pagination Indicator Dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                currentIndex === idx
                  ? "w-9 bg-[#C89B3C] shadow-md shadow-[#C89B3C]/30"
                  : "w-2.5 bg-[#06352A]/20 hover:bg-[#C89B3C]/60"
              }`}
              aria-label={`Go to offer slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Gold Navigation Arrow Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B3C]/50 bg-[#06352A] text-[#C89B3C] shadow-lg transition-all duration-300 hover:bg-[#C89B3C] hover:text-[#06352A] hover:scale-105"
            aria-label="Previous offer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B3C]/50 bg-[#06352A] text-[#C89B3C] shadow-lg transition-all duration-300 hover:bg-[#C89B3C] hover:text-[#06352A] hover:scale-105"
            aria-label="Next offer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
