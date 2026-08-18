"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, MapPin, Users, Bed, Bath, ArrowRight, Heart, Sparkles, Waves, ChevronLeft, ChevronRight } from "lucide-react";
import { Property } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";
import { generateLocalizedPath } from "@/lib/i18n";

interface PropertyCardProps {
  property: Property;
  onViewEstate?: (property: Property) => void;
  onBookNow?: (property: Property) => void;
}

import SafeImage from "@/components/SafeImage";

export default function PropertyCard({ property, onViewEstate, onBookNow }: PropertyCardProps) {
  const { lang, t } = useLanguage();
  const isEs = lang === "es";
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const images =
    property.galleryImages && property.galleryImages.length > 0
      ? [property.heroImage, ...property.galleryImages.filter((img) => img !== property.heroImage)]
      : [property.heroImage];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const title = isEs && property.titleEs ? property.titleEs : property.title;
  const tagline = isEs && property.taglineEs ? property.taglineEs : property.tagline;
  const location = isEs && property.locationEs ? property.locationEs : property.location;

  return (
    <div className="bg-[#FFFFFF] rounded-[24px] overflow-hidden border border-[#C89B3C]/20 hover:border-[#C89B3C]/50 flex flex-col justify-between group transition-all duration-500 hover:shadow-2xl hover:shadow-[#0B4D3B]/15 hover:-translate-y-1.5 h-full">
      {/* 1:1 Aspect Ratio Image Carousel Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#06352A]/10">
        <SafeImage
          src={images[currentImgIndex]}
          alt={title}
          fallbackType="villa"
          className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/90 via-transparent to-black/20" />

        {/* In-Card Gallery Carousel Navigation Arrows */}
        {images.length > 1 && (
          <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto z-10">
            <button
              type="button"
              onClick={handlePrevImage}
              className="w-8 h-8 rounded-full bg-[#06352A]/85 border border-[#C89B3C]/40 text-[#FAF8F3] flex items-center justify-center hover:bg-[#C89B3C] hover:text-[#06352A] transition-colors shadow-md"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="w-8 h-8 rounded-full bg-[#06352A]/85 border border-[#C89B3C]/40 text-[#FAF8F3] flex items-center justify-center hover:bg-[#C89B3C] hover:text-[#06352A] transition-colors shadow-md"
              aria-label="Next Image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* In-Card Gallery Dots Indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentImgIndex === idx ? "w-5 bg-[#C89B3C]" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {/* Location Badge */}
        <div className="absolute top-4 left-4 bg-[#06352A]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C89B3C]/35 flex items-center gap-1.5 text-xs text-[#FAF8F3]">
          <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
          <span>{location}</span>
        </div>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 z-10 ${
            isWishlisted
              ? "bg-[#C89B3C] border-[#C89B3C] text-[#06352A] scale-110"
              : "bg-[#06352A]/70 border-[#C89B3C]/40 text-[#FAF8F3] hover:text-[#C89B3C]"
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-[#06352A]" : ""}`} />
        </button>

        {/* Badges */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] font-semibold text-[#FAF8F3]">
          {property.badge && (
            <span className="bg-[#C89B3C] text-[#06352A] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              {property.badge}
            </span>
          )}
          <span className="bg-[#06352A]/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#C89B3C]/30 flex items-center gap-1">
            <Waves className="w-3 h-3 text-[#C89B3C]" />
            {isEs ? "Piscina Privada" : "Private Pool"}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-4 right-4 bg-[#06352A]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#C89B3C]/35 flex items-center gap-1 text-xs text-[#C89B3C] font-semibold">
          <Star className="w-3.5 h-3.5 fill-[#C89B3C]" />
          <span>{property.rating}</span>
          <span className="text-[#E8EFE9]/80 font-normal">({property.reviewsCount})</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow space-y-4">
        <div className="space-y-2">
          <h3 className="font-serif text-2xl text-[#06352A] font-bold group-hover:text-[#0B4D3B] transition-colors leading-snug">
            {title}
          </h3>
          <p className="text-xs text-[#5F6368] line-clamp-2 leading-relaxed font-light">
            {tagline}
          </p>
        </div>

        {/* Specs bar */}
        <div className="flex items-center justify-between border-t border-b border-[#0B4D3B]/10 py-3 text-xs text-[#5F6368] font-medium">
          <span className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-[#C89B3C]" /> {property.bedrooms} {t("card.beds")}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-[#C89B3C]" /> {property.bathrooms} {t("card.baths")}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#C89B3C]" /> {property.maxGuests} {t("card.guests")}
          </span>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 flex flex-col space-y-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-[#5F6368] uppercase tracking-wider block font-medium">
                {isEs ? "Desde" : "Starting at"}
              </span>
              <span className="text-3xl font-serif font-bold text-[#06352A]">
                ${property.pricePerNight.toLocaleString()}
              </span>
              <span className="text-xs text-[#5F6368] uppercase tracking-wider ml-1">
                {t("card.per_night")}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              href={generateLocalizedPath(`/properties/${property.id}`, lang)}
              className="w-full border border-[#06352A]/30 hover:border-[#06352A] bg-white text-[#06352A] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center hover:bg-[#FAF8F3] inline-block"
            >
              {isEs ? "VER RESIDENCIA" : "VIEW RESIDENCE"}
            </Link>

            {onBookNow ? (
              <button
                type="button"
                onClick={() => onBookNow(property)}
                className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center shadow-sm hover:shadow-md flex items-center justify-center gap-1 group/btn"
              >
                <span>{isEs ? "RESERVAR" : "BOOK NOW"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C] group-hover/btn:translate-x-1 transition-transform" />
              </button>
            ) : (
              <Link
                href={generateLocalizedPath(`/properties/${property.id}`, lang)}
                className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center shadow-sm hover:shadow-md flex items-center justify-center gap-1 group/btn inline-flex items-center justify-center"
              >
                <span>{isEs ? "RESERVAR" : "BOOK NOW"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C] group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

