"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Search,
  MapPin,
  Calendar,
  Users,
  Heart,
  Scale,
  X,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";
import { PROPERTIES, Property } from "@/data/mockData";
import PropertyCard from "@/components/PropertyCard";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import BookingModal from "@/components/BookingModal";
import { Button, Card, Container, Input, Section } from "@/components/ui";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

function PropertiesContent() {
  const { lang, t } = useLanguage();
  const isEs = lang === "es";
  const searchParams = useSearchParams();

  // Search & Filter States
  const [destination, setDestination] = useState<string>("all");
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");
  const [guests, setGuests] = useState<number>(2);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL ESTATES");
  const [priceRange, setPriceRange] = useState<number>(10000);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  useEffect(() => {
    const destParam = searchParams.get("destination");
    if (destParam) {
      setDestination(destParam);
    }
  }, [searchParams]);

  // Favorites & Compare State
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState<boolean>(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);

  // Booking Modal State
  const [selectedBookingProperty, setSelectedBookingProperty] = useState<Property | null>(null);

  // Favorite toggle
  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Compare toggle (max 3)
  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter((item) => item !== id));
    } else {
      if (compareList.length < 3) {
        setCompareList([...compareList, id]);
      }
    }
  };

  // Filter Categories Bar Options
  const categories = [
    { label: "ALL ESTATES", labelEs: "TODAS LAS FINCAS" },
    { label: "BEACHFRONT", labelEs: "FRENTE AL MAR" },
    { label: "RAINFOREST", labelEs: "SELVA" },
    { label: "CLIFFSIDE", labelEs: "ACANTILADO" },
    { label: "PRIVATE VILLA", labelEs: "VILLA PRIVADA" },
    { label: "ECO LUXURY", labelEs: "ECO LUJO" },
  ];

  // Dynamic Property Filtering
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (showFavoritesOnly && !favorites.includes(p.id)) return false;

      const matchDest =
        destination === "all" ||
        p.region === destination ||
        p.location.toLowerCase().includes(destination.toLowerCase());

      const matchGuests = p.maxGuests >= guests;
      const matchPrice = p.pricePerNight <= priceRange;

      let matchCat = true;
      const catKey = categoryFilter.toLowerCase().trim();

      if (catKey !== "all estates" && catKey !== "todas las fincas") {
        const targetCategory = catKey;
        if (p.categories && p.categories.length > 0) {
          matchCat = p.categories.some((c: string) => {
            const normC = c.toLowerCase().trim();
            return (
              normC === targetCategory ||
              targetCategory.includes(normC) ||
              normC.includes(targetCategory)
            );
          });
        } else {
          matchCat = false;
        }

        if (!matchCat) {
          if (targetCategory.includes("beachfront") || targetCategory.includes("frente al mar")) {
            matchCat = Boolean(
              p.hasBeachAccess ||
              p.tagline?.toLowerCase().includes("beachfront") ||
              p.tagline?.toLowerCase().includes("ocean") ||
              p.location?.toLowerCase().includes("beach")
            );
          } else if (targetCategory.includes("rainforest") || targetCategory.includes("selva")) {
            matchCat = Boolean(
              p.tagline?.toLowerCase().includes("rainforest") ||
              p.tagline?.toLowerCase().includes("jungle") ||
              p.description?.toLowerCase().includes("rainforest") ||
              p.location?.toLowerCase().includes("arenal") ||
              p.location?.toLowerCase().includes("osa")
            );
          } else if (targetCategory.includes("cliffside") || targetCategory.includes("acantilado")) {
            matchCat = Boolean(
              p.tagline?.toLowerCase().includes("clifftop") ||
              p.tagline?.toLowerCase().includes("cliffside") ||
              p.location?.toLowerCase().includes("papagayo") ||
              p.location?.toLowerCase().includes("cliff")
            );
          } else if (targetCategory.includes("private villa") || targetCategory.includes("villa privada")) {
            matchCat = Boolean(
              p.title?.toLowerCase().includes("villa") ||
              p.title?.toLowerCase().includes("estate") ||
              p.title?.toLowerCase().includes("residence") ||
              p.title?.toLowerCase().includes("casa")
            );
          } else if (targetCategory.includes("eco luxury") || targetCategory.includes("eco lujo")) {
            matchCat = Boolean(
              p.tagline?.toLowerCase().includes("eco") ||
              p.tagline?.toLowerCase().includes("sanctuary") ||
              p.badge === "ECO LUXURY" ||
              p.location?.toLowerCase().includes("monteverde") ||
              p.location?.toLowerCase().includes("osa")
            );
          }
        }
      }

      return matchDest && matchGuests && matchPrice && matchCat;
    });
  }, [destination, guests, priceRange, categoryFilter, showFavoritesOnly, favorites]);

  // Compared Properties Array
  const comparedProperties = useMemo(() => {
    return PROPERTIES.filter((p) => compareList.includes(p.id));
  }, [compareList]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E1E1E] pt-24 pb-24 font-sans">
      {/* 1. REFINED PAGE HERO */}
      <section className="relative h-[360px] sm:h-[400px] w-full flex flex-col justify-center items-center overflow-hidden bg-[#06352A] text-[#FAF8F3] border-b border-[#C89B3C]/20">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2600&q=95"
            alt="Photorealistic oceanfront luxury villa with infinity pool and Costa Rica Pacific scenery"
            className="hero-villa-image w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06352A]/85 via-[#06352A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/90 via-transparent to-black/20" />
        </div>

        <Container className="relative z-10 text-center space-y-3 my-auto pt-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#06352A]/85 border border-[#C89B3C]/45 text-[10px] font-bold uppercase tracking-[0.28em] text-[#C89B3C] backdrop-blur-md shadow-lg"
          >
            <Compass className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>THE PRIVATE ESTATE COLLECTION</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAF8F3]"
          >
            {isEs ? "Residencias Excepcionales." : "Exceptional Residences."}{" "}
            <span className="text-[#C89B3C] font-normal italic">
              {isEs ? "Estancias Extraordinarias." : "Extraordinary Stays."}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs sm:text-sm text-[#E8EFE9] max-w-2xl mx-auto font-light leading-relaxed drop-shadow-sm"
          >
            {isEs
              ? "Descubra villas privadas frente al mar, santuarios en la selva y fincas extraordinarias en toda Costa Rica."
              : "Discover private beachfront villas, rainforest sanctuaries and extraordinary estates across Costa Rica."}
          </motion.p>
        </Container>
      </section>

      {/* 2. PROPERTY SEARCH & FILTER CONTROLS */}
      <Container className="-mt-10 relative z-20">
        <Card variant="light" className="p-6 sm:p-8 space-y-6">
          {/* Desktop Filter Bar */}
          <div className="hidden lg:grid grid-cols-5 gap-4 items-end">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#06352A] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
                {isEs ? "DESTINO" : "DESTINATION"}
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-xs font-semibold text-[#06352A] focus-ring"
              >
                <option value="all">{isEs ? "Toda Costa Rica" : "All Costa Rica"}</option>
                <option value="papagayo">Peninsula Papagayo</option>
                <option value="manuel-antonio">Manuel Antonio</option>
                <option value="arenal">Arenal & La Fortuna</option>
                <option value="santa-teresa">Santa Teresa</option>
                <option value="nosara">Nosara & Guiones</option>
                <option value="tamarindo">Guanacaste & Tamarindo</option>
                <option value="monteverde">Monteverde</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#06352A] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" />
                {isEs ? "CHECK-IN" : "CHECK-IN"}
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-xs text-[#06352A] focus-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#06352A] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#C89B3C]" />
                {isEs ? "CHECK-OUT" : "CHECK-OUT"}
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-xs text-[#06352A] focus-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#06352A] flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#C89B3C]" />
                {isEs ? "HUÉSPEDES" : "GUESTS"}
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-xs font-semibold text-[#06352A] focus-ring"
              >
                <option value={1}>1 {isEs ? "Huésped" : "Guest"}</option>
                <option value={2}>2 {isEs ? "Huéspedes" : "Guests"}</option>
                <option value={6}>6 {isEs ? "Huéspedes" : "Guests"}</option>
                <option value={10}>10+ {isEs ? "Huéspedes" : "Guests"}</option>
                <option value={14}>14+ {isEs ? "Huéspedes" : "Guests"}</option>
              </select>
            </div>

            <div>
              <Button variant="secondary" size="md" className="w-full flex items-center justify-center gap-2">
                <Search className="w-4 h-4 text-[#C89B3C]" />
                <span>{isEs ? "BUSCAR FINCAS" : "SEARCH ESTATES"}</span>
              </Button>
            </div>
          </div>

          {/* Mobile Filter Toggle Button */}
          <div className="lg:hidden flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#06352A]">
              {filteredProperties.length} {isEs ? "Fincas Disponibles" : "Estates Available"}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="flex items-center gap-2 text-[#06352A] border-[#06352A]/30"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#C89B3C]" />
              <span>{isEs ? "FILTROS" : "FILTERS"}</span>
            </Button>
          </div>

          {/* Mobile Expandable Filter Panel */}
          {isMobileFilterOpen && (
            <div className="lg:hidden space-y-4 pt-4 border-t border-[#C89B3C]/20">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#06352A]">
                  {isEs ? "DESTINO" : "DESTINATION"}
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-xs text-[#06352A]"
                >
                  <option value="all">{isEs ? "Toda Costa Rica" : "All Costa Rica"}</option>
                  <option value="papagayo">Peninsula Papagayo</option>
                  <option value="manuel-antonio">Manuel Antonio</option>
                  <option value="arenal">Arenal & La Fortuna</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#06352A]">
                  {isEs ? "HUÉSPEDES" : "GUESTS"}
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-xs text-[#06352A]"
                >
                  <option value={1}>1 {isEs ? "Huésped" : "Guest"}</option>
                  <option value={2}>2 {isEs ? "Huéspedes" : "Guests"}</option>
                  <option value={6}>6 {isEs ? "Huéspedes" : "Guests"}</option>
                </select>
              </div>
            </div>
          )}

          {/* Price Range Slider & Filter Actions */}
          <div className="pt-2 border-t border-[#C89B3C]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#06352A]">
            <div className="flex items-center gap-2 w-full sm:w-1/2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F6368] shrink-0">
                {isEs ? "RANGO DE PRECIO:" : "PRICE RANGE:"}
              </span>
              <input
                type="range"
                min={2000}
                max={10000}
                step={250}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#06352A] cursor-pointer"
              />
              <span className="font-serif font-bold text-sm text-[#06352A] shrink-0">
                $500 – ${priceRange.toLocaleString()} / night
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full border transition-all font-semibold focus-ring ${
                  showFavoritesOnly
                    ? "bg-[#C89B3C] text-[#06352A] border-[#C89B3C]"
                    : "bg-[#FAF8F3] text-[#06352A] border-[#C89B3C]/30 hover:border-[#06352A]"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${showFavoritesOnly ? "fill-[#06352A]" : "text-[#C89B3C]"}`} />
                <span>
                  {isEs ? "MIS FAVORITOS" : "MY FAVORITES"} ({favorites.length})
                </span>
              </button>

              {(destination !== "all" || priceRange < 10000 || showFavoritesOnly) && (
                <button
                  type="button"
                  onClick={() => {
                    setDestination("all");
                    setPriceRange(10000);
                    setShowFavoritesOnly(false);
                    setCategoryFilter("ALL ESTATES");
                  }}
                  className="text-xs text-rose-700 font-bold hover:underline flex items-center gap-1 focus-ring"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isEs ? "Restablecer Filtros" : "Clear Filters"}</span>
                </button>
              )}
            </div>
          </div>
        </Card>
      </Container>

      {/* 3. PROPERTY CATEGORIES FILTER BAR */}
      <Container className="pt-12 pb-6">
        <div className="flex items-center justify-center flex-wrap gap-3 border-b border-[#C89B3C]/20 pb-6">
          {categories.map((cat) => {
            const isActive = categoryFilter === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => setCategoryFilter(cat.label)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-all border focus-ring ${
                  isActive
                    ? "bg-[#06352A] text-[#FAF8F3] border-[#06352A] shadow-md scale-105"
                    : "bg-[#FFFFFF] text-[#06352A] border-[#C89B3C]/30 hover:border-[#C89B3C] hover:bg-[#FAF8F3]"
                }`}
              >
                {isEs ? cat.labelEs : cat.label}
              </button>
            );
          })}
        </div>
      </Container>

      {/* 4. LUXURY PROPERTY LISTING GRID & RESULTS STATES */}
      <Container className="py-8">
        <div className="flex justify-between items-center mb-8">
          <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#5F6368]">
            {isEs ? "MOSTRANDO FINCAS PRIVADAS" : "SHOWING PRIVATE ESTATES"} ({filteredProperties.length})
          </span>
          <span className="text-xs text-[#5F6368] font-light hidden sm:inline">
            {isEs ? "Precios exclusivos con concierge incluido" : "Exclusive pricing with 24/7 concierge"}
          </span>
        </div>

        {filteredProperties.length === 0 ? (
          <Card variant="light" className="p-12 text-center space-y-4 max-w-lg mx-auto my-12 shadow-sm">
            <Search className="w-12 h-12 text-[#C89B3C] mx-auto" />
            <h3 className="font-serif text-2xl font-bold text-[#06352A]">
              {isEs ? "No se encontraron fincas" : "No Estates Found"}
            </h3>
            <p className="text-xs text-[#5F6368]">
              {isEs
                ? "Intente modificar sus filtros o restablecer la búsqueda para ver la colección."
                : "Try adjusting your search filters to explore our private collection."}
            </p>
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setDestination("all");
                setPriceRange(10000);
                setShowFavoritesOnly(false);
                setCategoryFilter("ALL ESTATES");
              }}
            >
              {isEs ? "VER TODAS LAS FINCAS" : "VIEW ALL ESTATES"}
            </Button>
          </Card>
        ) : (
          <FeaturedCarousel
            properties={filteredProperties}
            onBookNow={(p) => setSelectedBookingProperty(p)}
          />
        )}
      </Container>

      {/* 5. COMPARE PROPERTIES FLOATING BAR & MODAL */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#06352A] text-[#FAF8F3] border border-[#C89B3C]/50 px-6 py-4 rounded-full shadow-2xl flex items-center gap-6 animate-fade-in">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#C89B3C]" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {compareList.length} {isEs ? "Finca(s) Seleccionada(s)" : "Estate(s) Selected"}
            </span>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowCompareModal(true)}
          >
            {isEs ? "VER COMPARACIÓN" : "VIEW COMPARISON"}
          </Button>

          <button
            type="button"
            onClick={() => setCompareList([])}
            className="text-xs text-red-300 hover:text-white underline focus-ring"
          >
            {isEs ? "Limpiar" : "Clear"}
          </button>
        </div>
      )}

      {/* Comparison Modal */}
      <AnimatePresence>
        {showCompareModal && (
          <div
            className="fixed inset-0 z-50 bg-[#06352A]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setShowCompareModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF8F3] w-full max-w-5xl rounded-[28px] border border-[#C89B3C]/40 p-6 sm:p-8 shadow-2xl my-auto space-y-6 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-[#C89B3C]/20 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
                    {isEs ? "COMPARADOR DE FINCAS" : "ESTATE COMPARISON"}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#06352A]">
                    {isEs ? "Comparativa de Residencias" : "Residences Specs Comparison"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompareModal(false)}
                  className="p-2 rounded-full bg-[#E8EFE9] text-[#06352A] hover:bg-[#06352A] hover:text-white transition-all focus-ring"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {comparedProperties.map((p) => (
                  <Card key={p.id} variant="light" className="p-5 space-y-4 text-xs">
                    <img src={p.heroImage} alt={p.title} className="w-full h-40 object-cover rounded-xl" />
                    <h4 className="font-serif text-lg font-bold text-[#06352A]">{p.title}</h4>
                    <p className="text-[11px] text-[#5F6368] font-medium">{p.location}</p>

                    <div className="space-y-2 border-t border-[#C89B3C]/20 pt-3 text-[#06352A]">
                      <div className="flex justify-between">
                        <span className="text-[#5F6368]">{isEs ? "Precio / Noche:" : "Nightly Price:"}</span>
                        <span className="font-bold">${p.pricePerNight.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#5F6368]">{isEs ? "Habitaciones:" : "Bedrooms:"}</span>
                        <span className="font-bold">{p.bedrooms} Beds</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#5F6368]">{isEs ? "Huéspedes Max:" : "Max Guests:"}</span>
                        <span className="font-bold">{p.maxGuests} Guests</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#5F6368]">{isEs ? "Piscina Privada:" : "Private Pool:"}</span>
                        <span className="font-bold">{p.hasPool ? "Yes" : "No"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#5F6368]">{isEs ? "Chef Incluido:" : "Private Chef:"}</span>
                        <span className="font-bold">{p.hasChef ? "Yes" : "No"}</span>
                      </div>
                    </div>

                    <Link href={`/properties/${p.id}`} className="block w-full">
                      <Button variant="secondary" size="sm" className="w-full">
                        {isEs ? "VER RESIDENCIA" : "VIEW RESIDENCE"}
                      </Button>
                    </Link>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REUSABLE BOOKING MODAL */}
      {selectedBookingProperty && (
        <BookingModal
          property={selectedBookingProperty}
          onClose={() => setSelectedBookingProperty(null)}
        />
      )}
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-center">Loading Estates...</div>}>
      <PropertiesContent />
    </Suspense>
  );
}
