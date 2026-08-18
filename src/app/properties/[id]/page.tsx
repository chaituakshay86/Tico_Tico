"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { PROPERTIES, Property } from "@/data/mockData";
import { notFound } from "next/navigation";
import {
  Star,
  MapPin,
  Bed,
  Bath,
  Users,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  CreditCard,
  Building2,
  MessageSquare,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Card, Container, Section } from "@/components/ui";

export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { lang, t } = useLanguage();
  const isEs = lang === "es";

  const property = PROPERTIES.find((p) => p.id === resolvedParams.id);

  if (!property) {
    notFound();
  }

  // Gallery Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Booking Flow Step State (0 = Detail Page, 1 = Stay Details, 2 = Guest Info, 3 = Experiences, 4 = Payment, 5 = Confirmation)
  const [bookingStep, setBookingStep] = useState<number>(0);

  // Booking Inputs
  const [checkInDate, setCheckInDate] = useState<string>("2026-11-10");
  const [checkOutDate, setCheckOutDate] = useState<string>("2026-11-15");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guestName, setGuestName] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "bank">("card");
  const [cardNumber, setCardNumber] = useState<string>("4532 •••• •••• 8892");
  const [cardExpiry, setCardExpiry] = useState<string>("12/28");
  const [cardCvv, setCardCvv] = useState<string>("888");
  const [upiId, setUpiId] = useState<string>("guest@upi");
  const [bookingId, setBookingId] = useState<string>("");

  const allImages = [property.heroImage, ...property.galleryImages];

  const title = isEs && property.titleEs ? property.titleEs : property.title;
  const tagline = isEs && property.taglineEs ? property.taglineEs : property.tagline;
  const location = isEs && property.locationEs ? property.locationEs : property.location;
  const description = isEs && property.descriptionEs ? property.descriptionEs : property.description;

  // Calculation Math
  const nightCount = useMemoDays(checkInDate, checkOutDate);
  const accommodationTotal = property.pricePerNight * nightCount;

  const addonTotal = (property.optionalServices || [])
    .filter((s: { id: string; price: number; unit?: string }) => selectedAddons.includes(s.id))
    .reduce((acc: number, curr: { price: number; unit?: string }) => acc + curr.price * (curr.unit === "per day" ? nightCount : 1), 0);

  const taxesAndFees = Math.round((accommodationTotal + addonTotal) * 0.13);
  const grandTotal = accommodationTotal + addonTotal + taxesAndFees;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleStartBooking = () => {
    setBookingStep(1);
  };

  const handleNextStep = () => {
    if (bookingStep === 4) {
      const randomId = "TICO-" + Math.floor(100000 + Math.random() * 900000);
      setBookingId(randomId);
      setBookingStep(5);
    } else {
      setBookingStep((prev) => prev + 1);
    }
  };

  const nextLightboxImg = () => {
    setActiveImgIndex((prev) => (prev < allImages.length - 1 ? prev + 1 : 0));
  };

  const prevLightboxImg = () => {
    setActiveImgIndex((prev) => (prev > 0 ? prev - 1 : allImages.length - 1));
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E] font-sans">
      <Container>
        {/* Back Link */}
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#06352A] font-bold mb-6 hover:text-[#C89B3C] transition-colors bg-[#FFFFFF] px-4 py-2 rounded-full border border-[#C89B3C]/30 shadow-sm focus-ring"
        >
          <ArrowLeft className="w-4 h-4 text-[#C89B3C]" />
          <span>{isEs ? "VOLVER A FINCAS PRIVADAS" : "BACK TO ESTATES"}</span>
        </Link>

        {/* BOOKING FLOW PROGRESS INDICATOR */}
        {bookingStep > 0 && bookingStep < 5 && (
          <Card variant="light" className="p-4 sm:p-6 mb-8 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#06352A] mb-3">
              <span>{isEs ? `PASO ${bookingStep} DE 4` : `STEP ${bookingStep} OF 4`}</span>
              <button
                onClick={() => setBookingStep(0)}
                className="text-xs text-rose-700 font-semibold hover:underline focus-ring"
              >
                {isEs ? "Cancelar Reserva" : "Exit Booking"}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div className={`h-2 rounded-full transition-all ${bookingStep >= 1 ? "bg-[#06352A]" : "bg-gray-200"}`} />
              <div className={`h-2 rounded-full transition-all ${bookingStep >= 2 ? "bg-[#06352A]" : "bg-gray-200"}`} />
              <div className={`h-2 rounded-full transition-all ${bookingStep >= 3 ? "bg-[#06352A]" : "bg-gray-200"}`} />
              <div className={`h-2 rounded-full transition-all ${bookingStep >= 4 ? "bg-[#06352A]" : "bg-gray-200"}`} />
            </div>

            <div className="flex justify-between text-[10px] text-[#5F6368] font-semibold uppercase tracking-widest pt-2">
              <span>{isEs ? "1. Fechas" : "1. Stay Details"}</span>
              <span>{isEs ? "2. Huésped" : "2. Guest Info"}</span>
              <span>{isEs ? "3. Servicios" : "3. Experiences"}</span>
              <span>{isEs ? "4. Pago" : "4. Payment"}</span>
            </div>
          </Card>
        )}

        {/* DETAIL PAGE BODY */}
        {bookingStep === 0 && (
          <div>
            {/* Header Info */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#C89B3C] font-semibold uppercase tracking-[0.2em]">
                  <MapPin className="w-4 h-4 text-[#C89B3C]" />
                  <span>{location}</span>
                  <span className="text-gray-400">•</span>
                  <span className="bg-[#06352A]/10 px-2.5 py-0.5 rounded-full text-[#06352A] font-bold text-[10px]">
                    {property.badge || "EXCLUSIVE ESTATE"}
                  </span>
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#06352A]">
                  {title}
                </h1>
                <p className="text-xs sm:text-base text-[#5F6368] font-light leading-relaxed max-w-3xl">
                  {tagline}
                </p>
              </div>

              <Card variant="light" className="flex items-center gap-4 px-6 py-4 shrink-0">
                <div>
                  <span className="text-3xl font-serif font-bold text-[#06352A]">
                    ${property.pricePerNight.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#5F6368] ml-1 uppercase">{t("card.per_night")}</span>
                </div>
                <div className="border-l border-[#C89B3C]/25 pl-4 text-xs text-[#C89B3C]">
                  <div className="flex items-center gap-1 font-bold text-[#06352A]">
                    <Star className="w-4 h-4 fill-[#C89B3C] text-[#C89B3C]" /> {property.rating}
                  </div>
                  <span className="text-[#5F6368] text-[11px]">({property.reviewsCount} {isEs ? "Reseñas" : "Reviews"})</span>
                </div>
              </Card>
            </div>

            {/* 1. IMMERSIVE GALLERY GRID */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 rounded-[28px] overflow-hidden border border-[#C89B3C]/30 shadow-lg relative group">
              <div
                className="md:col-span-3 h-[450px] relative overflow-hidden cursor-pointer"
                onClick={() => {
                  setActiveImgIndex(0);
                  setLightboxOpen(true);
                }}
              >
                <img
                  src={property.heroImage}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <button
                  type="button"
                  className="absolute bottom-4 right-4 bg-[#06352A]/85 backdrop-blur-md text-[#FAF8F3] font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-[#C89B3C]/40 flex items-center gap-2 focus-ring"
                >
                  <Maximize2 className="w-4 h-4 text-[#C89B3C]" />
                  <span>{isEs ? "VER GALERÍA COMPLETA" : "VIEW FULL GALLERY"}</span>
                </button>
              </div>

              <div className="hidden md:flex flex-col gap-4 h-[450px]">
                {property.galleryImages.slice(0, 2).map((img, idx) => (
                  <div
                    key={idx}
                    className="h-1/2 w-full relative overflow-hidden cursor-pointer"
                    onClick={() => {
                      setActiveImgIndex(idx + 1);
                      setLightboxOpen(true);
                    }}
                  >
                    <img
                      src={img}
                      alt={`${title} gallery ${idx + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Content & Sticky Sidebar Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                {/* Specs Bar */}
                <Card variant="light" className="p-6 flex justify-around text-center text-xs sm:text-sm">
                  <div>
                    <Bed className="w-6 h-6 text-[#C89B3C] mx-auto mb-1.5" />
                    <span className="block font-bold text-[#06352A]">{property.bedrooms} {t("card.beds")}</span>
                    <span className="text-xs text-[#5F6368]">{isEs ? "Suites King" : "King Suites"}</span>
                  </div>
                  <div className="border-l border-[#C89B3C]/20"></div>
                  <div>
                    <Bath className="w-6 h-6 text-[#C89B3C] mx-auto mb-1.5" />
                    <span className="block font-bold text-[#06352A]">{property.bathrooms} {t("card.baths")}</span>
                    <span className="text-xs text-[#5F6368]">{isEs ? "Baño Privado" : "En-Suite Bath"}</span>
                  </div>
                  <div className="border-l border-[#C89B3C]/20"></div>
                  <div>
                    <Users className="w-6 h-6 text-[#C89B3C] mx-auto mb-1.5" />
                    <span className="block font-bold text-[#06352A]">{property.maxGuests} {t("card.guests")}</span>
                    <span className="text-xs text-[#5F6368]">{isEs ? "Finca Privada" : "Private Estate"}</span>
                  </div>
                </Card>

                {/* Overview */}
                <div className="space-y-4">
                  <h2 className="font-serif text-3xl font-bold text-[#06352A]">
                    {isEs ? "Sobre la Residencia" : "About The Residence"}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5F6368] leading-relaxed font-light text-justify whitespace-pre-line">
                    {description}
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                    {isEs ? "Experiencia Destacada del Huésped" : "Guest Experience & Highlights"}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {property.highlights.map((item, idx) => (
                      <Card key={idx} variant="light" className="p-4 flex items-center gap-3 text-xs text-[#06352A]">
                        <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0" />
                        <span className="font-medium">{item}</span>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                    {isEs ? "Amenidades de Ultra Lujo" : "Estate Amenities"}
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.amenities.map((amenity, idx) => (
                      <Card key={idx} variant="light" className="px-4 py-3.5 text-xs text-[#06352A] font-semibold flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
                        <span>{amenity}</span>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Bedrooms */}
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                    {isEs ? "Configuración de Habitaciones" : "Bedroom Configurations"}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(property.roomDetails || [
                      { name: "Master Ocean Suite", bed: "King Bed", view: "Pacific Ocean View", bath: "En-suite Jacuzzi & Rain Shower" },
                      { name: "Canopy Suite 1", bed: "King Bed", view: "Rainforest View", bath: "En-suite Private Bath" },
                      { name: "Garden Suite 2", bed: "Two Double Beds", view: "Garden View", bath: "Private En-suite" }
                    ]).map((room: { name?: string; bed?: string; view?: string; bath?: string }, i: number) => (
                      <Card key={i} variant="light" className="p-5 space-y-2 text-xs">
                        <div className="flex justify-between items-center">
                          <h4 className="font-serif text-base font-bold text-[#06352A]">{room.name}</h4>
                          <span className="text-[10px] font-bold text-[#C89B3C] uppercase bg-[#FAF8F3] px-2 py-0.5 rounded">{room.bed}</span>
                        </div>
                        <p className="text-[#5F6368]">{room.view}</p>
                        <p className="text-[#5F6368] font-light">{room.bath}</p>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Concierge Addons */}
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                    {isEs ? "Servicios y Experiencias Adicionales" : "Bespoke Concierge Add-On Services"}
                  </h2>
                  <div className="space-y-3">
                    {(property.optionalServices || [
                      { id: "chef-service", name: "Full-Time Executive Chef & Sommelier", nameEs: "Chef Ejecutivo y Sommelier", price: 350, unit: "per day" },
                      { id: "heli-transfer", name: "Helicopter Airport Transfer", nameEs: "Traslado en Helicóptero", price: 1200, unit: "per flight" },
                      { id: "yacht-charter", name: "Private Sunset Yacht Charter", nameEs: "Chárter Privado de Yate al Atardecer", price: 650, unit: "per session" }
                    ]).map((addon: { id: string; name: string; nameEs?: string; price: number; unit?: string }) => {
                      const isSelected = selectedAddons.includes(addon.id);
                      return (
                        <div
                          key={addon.id}
                          onClick={() => toggleAddon(addon.id)}
                          className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between text-xs focus-ring ${
                            isSelected
                              ? "bg-[#06352A] text-white border-[#06352A] shadow-md"
                              : "bg-[#FFFFFF] text-[#06352A] border-[#C89B3C]/30 hover:border-[#C89B3C]"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${isSelected ? "border-white bg-[#C89B3C] text-[#06352A]" : "border-[#C89B3C]/30"}`}>
                              {isSelected && <Check className="w-3.5 h-3.5 font-bold" />}
                            </div>
                            <span className="font-semibold">{isEs && addon.nameEs ? addon.nameEs : addon.name}</span>
                          </div>
                          <span className="font-serif font-bold text-sm">
                            +${addon.price.toLocaleString()} <span className="text-[10px] font-normal uppercase">({addon.unit})</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sticky Booking Sidebar */}
              <div className="space-y-6">
                <Card variant="light" className="p-8 space-y-6 sticky top-28 shadow-xl">
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#C89B3C] uppercase tracking-[0.24em] font-bold">
                      {isEs ? "PRECIO DINÁMICO DE RESERVA" : "DYNAMIC ESTATE CALCULATOR"}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-serif font-bold text-[#06352A]">
                        ${property.pricePerNight.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#5F6368] uppercase">/ night</span>
                    </div>
                  </div>

                  <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#C89B3C]/30 space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-bold uppercase text-[#06352A] block mb-1">Check-in</label>
                        <input
                          type="date"
                          value={checkInDate}
                          onChange={(e) => setCheckInDate(e.target.value)}
                          className="w-full bg-white p-2 rounded-lg border border-[#C89B3C]/30 text-xs focus-ring"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase text-[#06352A] block mb-1">Check-out</label>
                        <input
                          type="date"
                          value={checkOutDate}
                          onChange={(e) => setCheckOutDate(e.target.value)}
                          className="w-full bg-white p-2 rounded-lg border border-[#C89B3C]/30 text-xs focus-ring"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase text-[#06352A] block mb-1">Guests</label>
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full bg-white p-2 rounded-lg border border-[#C89B3C]/30 text-xs focus-ring"
                      >
                        <option value={2}>2 Guests</option>
                        <option value={4}>4 Guests</option>
                        <option value={8}>8 Guests</option>
                        <option value={12}>12 Guests</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs border-t border-[#C89B3C]/20 pt-4 text-[#06352A]">
                    <div className="flex justify-between">
                      <span className="text-[#5F6368]">${property.pricePerNight.toLocaleString()} × {nightCount} nights:</span>
                      <span className="font-semibold">${accommodationTotal.toLocaleString()}</span>
                    </div>

                    {addonTotal > 0 && (
                      <div className="flex justify-between">
                        <span className="text-[#5F6368]">Selected Add-on Services:</span>
                        <span className="font-semibold">${addonTotal.toLocaleString()}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span className="text-[#5F6368]">Taxes & Resort Fees (13%):</span>
                      <span className="font-semibold">${taxesAndFees.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between text-base font-serif font-bold text-[#06352A] border-t border-[#C89B3C]/20 pt-2">
                      <span>TOTAL ESTIMATE:</span>
                      <span className="text-[#06352A]">${grandTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button variant="primary" size="lg" onClick={handleStartBooking} className="w-full">
                    {isEs ? "RESERVAR ESTA FINCA" : "RESERVE THIS ESTATE"}
                  </Button>

                  <div className="flex items-center gap-2 text-[10px] text-[#5F6368] justify-center text-center">
                    <ShieldCheck className="w-4 h-4 text-[#C89B3C] shrink-0" />
                    <span>SSL Encrypted • 24/7 VIP Concierge Confirmation</span>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* BOOKING STEP 1 */}
        {bookingStep === 1 && (
          <Card variant="light" className="max-w-2xl mx-auto p-8 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#06352A]">{isEs ? "1. Detalles de la Estancia" : "1. Confirm Stay Details"}</h3>
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-[#06352A] block mb-1">Check-in</label>
                  <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                </div>
                <div>
                  <label className="font-bold text-[#06352A] block mb-1">Check-out</label>
                  <input type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                </div>
              </div>
              <div>
                <label className="font-bold text-[#06352A] block mb-1">Total Guests</label>
                <input type="number" min={1} max={property.maxGuests} value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
              </div>
            </div>
            <Button variant="secondary" size="lg" onClick={handleNextStep} className="w-full">
              {isEs ? "CONTINUAR A INFORMACIÓN DEL HUÉSPED" : "CONTINUE TO GUEST INFO"} →
            </Button>
          </Card>
        )}

        {/* BOOKING STEP 2 */}
        {bookingStep === 2 && (
          <Card variant="light" className="max-w-2xl mx-auto p-8 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#06352A]">{isEs ? "2. Información del Huésped" : "2. Primary Guest Information"}</h3>
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-[#06352A] block mb-1">Full Name</label>
                <input type="text" placeholder="Lord Alexander Wright" value={guestName} onChange={(e) => setGuestName(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-[#06352A] block mb-1">Email Address</label>
                  <input type="email" placeholder="alexander@luxury.com" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                </div>
                <div>
                  <label className="font-bold text-[#06352A] block mb-1">Phone / WhatsApp</label>
                  <input type="tel" placeholder="+1 (555) 019-2831" value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                </div>
              </div>
            </div>
            <Button variant="secondary" size="lg" onClick={handleNextStep} className="w-full">
              {isEs ? "CONTINUAR A SERVICIOS ADICIONALES" : "CONTINUE TO EXPERIENCES"} →
            </Button>
          </Card>
        )}

        {/* BOOKING STEP 3 */}
        {bookingStep === 3 && (
          <Card variant="light" className="max-w-2xl mx-auto p-8 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#06352A]">{isEs ? "3. Experiencias Adicionales" : "3. Additional Concierge Experiences"}</h3>
            <div className="space-y-3">
              {(property.optionalServices || [
                { id: "chef-service", name: "Full-Time Executive Chef & Sommelier", price: 350 },
                { id: "heli-transfer", name: "Helicopter Airport Transfer", price: 1200 },
                { id: "yacht-charter", name: "Private Sunset Yacht Charter", price: 650 }
              ]).map((addon: { id: string; name: string; price: number }) => {
                const isSelected = selectedAddons.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between text-xs ${
                      isSelected ? "bg-[#06352A] text-white border-[#06352A]" : "bg-[#FAF8F3] text-[#06352A] border-[#C89B3C]/30"
                    }`}
                  >
                    <span>{addon.name}</span>
                    <span className="font-bold">+${addon.price}</span>
                  </div>
                );
              })}
            </div>
            <Button variant="secondary" size="lg" onClick={handleNextStep} className="w-full">
              {isEs ? "CONTINUAR AL PAGO SEGURO" : "CONTINUE TO PAYMENT"} →
            </Button>
          </Card>
        )}

        {/* BOOKING STEP 4 */}
        {bookingStep === 4 && (
          <Card variant="light" className="max-w-2xl mx-auto p-8 space-y-6">
            <div className="border-b border-[#C89B3C]/20 pb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">DEMO PAYMENT GATEWAY</span>
              <h3 className="font-serif text-2xl font-bold text-[#06352A]">{isEs ? "4. Pago Seguro VIP" : "4. Secure VIP Payment"}</h3>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-3 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 focus-ring ${
                  paymentMethod === "card" ? "bg-[#06352A] text-white border-[#06352A]" : "bg-[#FAF8F3] text-[#06352A] border-[#C89B3C]/30"
                }`}
              >
                <CreditCard className="w-4 h-4" /> Card
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`p-3 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 focus-ring ${
                  paymentMethod === "upi" ? "bg-[#06352A] text-white border-[#06352A]" : "bg-[#FAF8F3] text-[#06352A] border-[#C89B3C]/30"
                }`}
              >
                <Sparkles className="w-4 h-4" /> UPI
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("bank")}
                className={`p-3 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 focus-ring ${
                  paymentMethod === "bank" ? "bg-[#06352A] text-white border-[#06352A]" : "bg-[#FAF8F3] text-[#06352A] border-[#C89B3C]/30"
                }`}
              >
                <Building2 className="w-4 h-4" /> Bank
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-[11px] text-amber-800">
              ⚠️ <strong>DEMO PAYMENT / TEST MODE:</strong> No actual money will be charged.
            </div>

            {paymentMethod === "card" && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-[#06352A] block mb-1">Card Number</label>
                  <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-[#06352A] block mb-1">Expiry Date</label>
                    <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                  </div>
                  <div>
                    <label className="font-bold text-[#06352A] block mb-1">CVV Security Code</label>
                    <input type="password" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "upi" && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-[#06352A] block mb-1">Virtual Payment Address (UPI ID)</label>
                  <input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full p-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3]" />
                </div>
              </div>
            )}

            {paymentMethod === "bank" && (
              <div className="bg-[#FAF8F3] p-4 rounded-xl border border-[#C89B3C]/30 space-y-2 text-xs text-[#06352A]">
                <div className="flex justify-between"><span>Bank Name:</span><span className="font-bold">First National Bank Costa Rica</span></div>
                <div className="flex justify-between"><span>Account Name:</span><span className="font-bold">TicoTico Private Estates Escrow</span></div>
                <div className="flex justify-between"><span>Account Number:</span><span className="font-bold">9982-1049-8831</span></div>
              </div>
            )}

            <div className="border-t border-[#C89B3C]/20 pt-4 flex justify-between items-center">
              <span className="font-serif text-lg font-bold text-[#06352A]">Total Due:</span>
              <span className="font-serif text-2xl font-bold text-[#06352A]">${grandTotal.toLocaleString()}</span>
            </div>

            <Button variant="primary" size="lg" onClick={handleNextStep} className="w-full">
              🔒 {isEs ? `PAY $${grandTotal.toLocaleString()} & CONFIRM` : `PAY $${grandTotal.toLocaleString()} & CONFIRM`}
            </Button>
          </Card>
        )}

        {/* BOOKING STEP 5: CONFIRMATION */}
        {bookingStep === 5 && (
          <Card variant="light" className="max-w-2xl mx-auto p-8 shadow-2xl space-y-6 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-[#06352A]/10 border-2 border-[#C89B3C] text-[#06352A] flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-[#C89B3C]" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C89B3C]">CONFIRMATION COMPLETE</span>
              <h2 className="font-serif text-3xl font-bold text-[#06352A]">YOUR PRIVATE ESCAPE IS CONFIRMED</h2>
              <p className="text-xs text-[#5F6368]">Booking ID: <strong className="text-[#06352A]">{bookingId}</strong></p>
            </div>

            <div className="bg-[#FAF8F3] p-6 rounded-2xl border border-[#C89B3C]/30 text-left text-xs space-y-2 text-[#06352A]">
              <div className="flex justify-between"><span>Property:</span><span className="font-bold">{title}</span></div>
              <div className="flex justify-between"><span>Location:</span><span className="font-bold">{location}</span></div>
              <div className="flex justify-between"><span>Dates:</span><span className="font-bold">{checkInDate} to {checkOutDate}</span></div>
              <div className="flex justify-between"><span>Guests:</span><span className="font-bold">{guestCount} Guests</span></div>
              <div className="flex justify-between border-t border-[#C89B3C]/20 pt-2"><span>Total Paid:</span><span className="font-bold text-sm">${grandTotal.toLocaleString()}</span></div>
            </div>

            <div className="pt-2 space-y-3">
              <span className="text-[10px] uppercase font-bold text-[#5F6368] tracking-wider block">Send Confirmation Voucher:</span>
              <div className="flex flex-wrap gap-2 justify-center">
                <a href={`https://wa.me/50688888888?text=Hello%20TicoTico%20Concierge,%20my%20Booking%20ID%20is%20${bookingId}`} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white px-4 py-2.5 rounded-full text-xs font-bold flex items-center gap-1.5 focus-ring">
                  <MessageSquare className="w-3.5 h-3.5" /> Send to WhatsApp
                </a>
              </div>
            </div>

            <div className="pt-4 flex justify-center gap-4">
              <Link href="/properties">
                <Button variant="outline" size="md" className="text-[#06352A] border-[#06352A]/30">
                  RETURN TO ESTATES
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </Container>

      {/* FULL SCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-[#C89B3C] transition-colors p-2 focus-ring"
                aria-label="Close Lightbox"
              >
                <X className="w-8 h-8" />
              </button>

              <img
                src={allImages[activeImgIndex]}
                alt={`${title} view ${activeImgIndex + 1}`}
                className="max-h-[75vh] w-auto object-contain rounded-2xl border border-[#C89B3C]/40 shadow-2xl"
              />

              <button
                onClick={prevLightboxImg}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#C89B3C] hover:text-[#06352A] transition-all border border-white/20 focus-ring"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextLightboxImg}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#C89B3C] hover:text-[#06352A] transition-all border border-white/20 focus-ring"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MOBILE STICKY BOTTOM BOOKING BAR */}
      {bookingStep === 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#06352A] text-[#FAF8F3] border-t border-[#C89B3C]/30 px-6 py-4 flex items-center justify-between shadow-2xl">
          <div>
            <span className="text-xl font-serif font-bold text-[#FAF8F3]">
              ${property.pricePerNight.toLocaleString()}
            </span>
            <span className="text-[10px] text-[#A4B8AE] uppercase block">/ night</span>
          </div>
          <Button variant="primary" size="md" onClick={handleStartBooking}>
            {isEs ? "RESERVAR" : "BOOK NOW"}
          </Button>
        </div>
      )}
    </div>
  );
}

// Helper calculation function
function useMemoDays(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 5;
  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  const diff = (end - start) / (1000 * 3600 * 24);
  return diff > 0 ? diff : 5;
}
