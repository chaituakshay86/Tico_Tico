"use client";

import Link from "next/link";
import { Tag, Calendar, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Offer } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";
import SafeImage from "@/components/SafeImage";

interface OfferCardProps {
  offer: Offer;
  onClaimOffer?: (offer: Offer) => void;
}

export default function OfferCard({ offer, onClaimOffer }: OfferCardProps) {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const title = isEs && offer.titleEs ? offer.titleEs : offer.title;
  const description = isEs && offer.descriptionEs ? offer.descriptionEs : offer.description;
  const validity = isEs && offer.validityEs ? offer.validityEs : offer.validity;

  return (
    <div className="bg-[#FFFFFF] rounded-[24px] overflow-hidden border border-[#C89B3C]/25 hover:border-[#C89B3C]/60 flex flex-col justify-between group shadow-sm hover:shadow-2xl hover:shadow-[#0B4D3B]/15 hover:-translate-y-1.5 transition-all duration-500 h-full">
      {/* 1:1 Aspect Ratio Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#06352A]/10">
        <SafeImage
          src={offer.image}
          alt={title}
          fallbackType="offer"
          className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/90 via-[#06352A]/20 to-transparent" />

        {/* Offer Discount Badge */}
        <div className="absolute top-4 left-4 bg-gradient-to-r from-[#C89B3C] to-[#B0873E] text-[#06352A] text-[11px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-md border border-[#FAF8F3]/30">
          {offer.discount}
        </div>

        {/* Minimum Stay Badge */}
        <div className="absolute bottom-4 left-4 text-xs font-semibold text-[#FAF8F3] flex items-center gap-1.5 bg-[#06352A]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#C89B3C]/35">
          <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
          <span>{offer.minNights} {isEs ? "noches mín." : "nights min."}</span>
        </div>
      </div>

      {/* Offer Content */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#C89B3C] font-semibold">
            <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{validity}</span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#06352A] group-hover:text-[#0B4D3B] transition-colors leading-tight">
            {title}
          </h3>

          <p className="text-xs text-[#5F6368] leading-relaxed font-light line-clamp-2">
            {description}
          </p>
        </div>

        {/* Promo Code & Actions */}
        <div className="space-y-3.5 pt-3 border-t border-[#C89B3C]/15">
          <div className="bg-[#FAF8F3] border border-[#C89B3C]/30 p-2.5 rounded-xl flex justify-between items-center text-xs">
            <span className="text-[#5F6368] font-medium text-[11px]">{isEs ? "Código Promo:" : "Promo Code:"}</span>
            <span className="font-mono text-[#06352A] font-bold tracking-widest bg-[#C89B3C]/20 px-2.5 py-0.5 rounded text-[11px]">
              {offer.code}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/offers`}
              className="w-full border border-[#06352A]/30 hover:border-[#06352A] bg-white text-[#06352A] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center hover:bg-[#FAF8F3] inline-block"
            >
              {isEs ? "VER OFERTA" : "VIEW OFFER"}
            </Link>

            <Link
              href={`/properties?offer=${offer.code}`}
              className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-[10px] uppercase tracking-[0.16em] py-3 rounded-xl transition-all text-center shadow-sm hover:shadow-md flex items-center justify-center gap-1 group/btn inline-flex"
            >
              <span>{isEs ? "RESERVAR" : "BOOK NOW"}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C] group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
