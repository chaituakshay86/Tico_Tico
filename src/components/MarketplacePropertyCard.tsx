"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Star,
  MapPin,
  Users,
  Bed,
  Bath,
  Heart,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CalendarCheck,
  ArrowRight,
  Sparkles,
  Waves
} from "lucide-react";
import { Property } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";

interface MarketplacePropertyCardProps {
  property: Property;
  onViewProperty?: (property: Property) => void;
  onCheckAvailability?: (property: Property) => void;
}

export default function MarketplacePropertyCard({
  property,
  onViewProperty,
  onCheckAvailability,
}: MarketplacePropertyCardProps) {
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
    <div className="bg-[#FFFFFF] rounded-[24px] overflow-hidden border border-[#C89B3C]/25 hover:border-[#C89B3C]/60 flex flex-col justify-between group transition-all duration-500 hover:shadow-[0_20px_50px_rgba(11,77,59,0.12)] hover:-translate-y-1.5 h-full">
      {/* Image Gallery Carousel Header (1:1 Aspect Ratio) */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#06352A]/10">
        <img
          src={images[currentImgIndex]}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/85 via-transparent to-black/25" />

        {/* Badge (e.g. FEATURED / PRIVATE ESTATE) */}
        {property.badge && (
          <div className="absolute top-4 left-4 bg-[#06352A]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#C89B3C]/40 text-[9px] font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
            {property.badge}
          </div>
        )}

        {/* Wishlist Heart Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 ${
            isWishlisted
              ? "bg-[#C89B3C] border-[#C89B3C] text-[#06352A] scale-110 shadow-lg"
              : "bg-[#06352A]/70 border-[#C89B3C]/40 text-[#FAF8F3] hover:text-[#C89B3C]"
          }`}
          aria-label="Save to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-[#06352A]" : ""}`} />
        </button>

        {/* In-Card Gallery Navigation Arrows */}
        {images.length > 1 && (
          <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto">
            <button
              type="button"
              onClick={handlePrevImage}
              className="w-8 h-8 rounded-full bg-[#06352A]/80 border border-[#C89B3C]/40 text-[#FAF8F3] flex items-center justify-center hover:bg-[#06352A] hover:text-[#C89B3C] transition-colors"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="w-8 h-8 rounded-full bg-[#06352A]/80 border border-[#C89B3C]/40 text-[#FAF8F3] flex items-center justify-center hover:bg-[#06352A] hover:text-[#C89B3C] transition-colors"
              aria-label="Next Image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Gallery Dots Indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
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

        {/* Rating Badge */}
        <div className="absolute bottom-3 right-3 bg-[#06352A]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#C89B3C]/40 flex items-center gap-1 text-[11px] text-[#C89B3C] font-semibold">
          <Star className="w-3.5 h-3.5 fill-[#C89B3C]" />
          <span>{property.rating}</span>
          <span className="text-[#E8EFE9]/80 font-normal">({property.reviewsCount})</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-[#C89B3C] font-semibold uppercase tracking-[0.16em]">
            <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{location}</span>
          </div>

          <h3 className="font-serif text-2xl text-[#06352A] font-bold group-hover:text-[#0B4D3B] transition-colors leading-snug">
            {title}
          </h3>

          <p className="text-xs text-[#5F6368] line-clamp-2 leading-relaxed font-light">
            {tagline}
          </p>
        </div>

        {/* Real Estate Specs Bar */}
        <div className="grid grid-cols-4 gap-2 border-t border-b border-[#0B4D3B]/12 py-3 text-[11px] text-[#06352A] font-medium text-center bg-[#FAF8F3]/60 rounded-xl">
          <div className="flex flex-col items-center">
            <Bed className="w-4 h-4 text-[#C89B3C] mb-0.5" />
            <span>{property.bedrooms} {isEs ? "Dorm" : "Beds"}</span>
          </div>
          <div className="flex flex-col items-center border-l border-[#0B4D3B]/10">
            <Bath className="w-4 h-4 text-[#C89B3C] mb-0.5" />
            <span>{property.bathrooms} {isEs ? "Baños" : "Baths"}</span>
          </div>
          <div className="flex flex-col items-center border-l border-[#0B4D3B]/10">
            <Users className="w-4 h-4 text-[#C89B3C] mb-0.5" />
            <span>{property.maxGuests} {isEs ? "Huéspedes" : "Guests"}</span>
          </div>
          <div className="flex flex-col items-center border-l border-[#0B4D3B]/10">
            <Maximize2 className="w-3.5 h-3.5 text-[#C89B3C] mb-0.5" />
            <span>{property.propertySize || "8,500 sq ft"}</span>
          </div>
        </div>

        {/* Key Amenities Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {property.amenities.slice(0, 3).map((am, aIdx) => (
            <span
              key={aIdx}
              className="bg-[#FAF8F3] text-[#06352A] text-[10px] px-2.5 py-1 rounded-md border border-[#C89B3C]/20 font-medium"
            >
              {am}
            </span>
          ))}
        </div>

        {/* Pricing & Actions */}
        <div className="pt-2 space-y-3">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-serif font-bold text-[#06352A]">
                ${property.pricePerNight.toLocaleString()}
              </span>
              <span className="text-xs text-[#5F6368] font-normal uppercase tracking-wider">
                {t("card.per_night")}
              </span>
            </div>
            <span className="text-[10px] text-[#5F6368] italic block mt-0.5">
              {isEs ? "*Impuestos y tarifas calculados al pagar" : "Taxes & service fees calculated at checkout"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {onViewProperty ? (
              <button
                type="button"
                onClick={() => onViewProperty(property)}
                className="w-full border border-[#06352A]/30 hover:border-[#06352A] bg-white text-[#06352A] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center hover:bg-[#FAF8F3]"
              >
                {isEs ? "VER PROPIEDAD" : "VIEW PROPERTY"}
              </button>
            ) : (
              <Link
                href={`/properties/${property.id}`}
                className="w-full border border-[#06352A]/30 hover:border-[#06352A] bg-white text-[#06352A] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center hover:bg-[#FAF8F3] inline-block"
              >
                {isEs ? "VER PROPIEDAD" : "VIEW PROPERTY"}
              </Link>
            )}

            {onCheckAvailability ? (
              <button
                type="button"
                onClick={() => onCheckAvailability(property)}
                className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center shadow-sm hover:shadow-md flex items-center justify-center gap-1 group/btn"
              >
                <span>{isEs ? "DISPONIBILIDAD" : "CHECK AVAILABILITY"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C] group-hover/btn:translate-x-1 transition-transform" />
              </button>
            ) : (
              <Link
                href={`/properties/${property.id}`}
                className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center shadow-sm hover:shadow-md flex items-center justify-center gap-1 group/btn"
              >
                <span>{isEs ? "DISPONIBILIDAD" : "CHECK AVAILABILITY"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C] group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
