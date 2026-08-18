"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Calendar, ShieldCheck, ArrowRight, MapPin, Users, Lock, CheckCircle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const propertyId = searchParams.get("propertyId") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guestsParam = parseInt(searchParams.get("guests") || "2", 10);

  const [property, setProperty] = useState<any | null>(null);
  const [isLoadingProperty, setIsLoadingProperty] = useState<boolean>(true);

  // Form Fields
  const [fullName, setFullName] = useState<string>(user?.name || "");
  const [email, setEmail] = useState<string>(user?.email || "");
  const [phone, setPhone] = useState<string>(user?.phone || "");
  const [specialRequests, setSpecialRequests] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<string>("CREDIT_CARD");

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.name || "");
      if (!email) setEmail(user.email || "");
      if (!phone && user.phone) setPhone(user.phone);
    }
  }, [user]);

  useEffect(() => {
    if (propertyId) {
      async function fetchProperty() {
        try {
          const res = await fetch(`/api/properties/${propertyId}`);
          const data = await res.json();
          if (data.success && data.data) {
            setProperty(data.data);
          } else {
            setErrorMsg(isEs ? "Propiedad no encontrada." : "Selected villa property not found.");
          }
        } catch {
          setErrorMsg(isEs ? "Error al cargar los datos de la propiedad." : "Failed to load property details.");
        } finally {
          setIsLoadingProperty(false);
        }
      }
      fetchProperty();
    } else {
      setIsLoadingProperty(false);
    }
  }, [propertyId, isEs]);

  // Calculations
  const checkInDate = checkIn ? new Date(checkIn) : null;
  const checkOutDate = checkOut ? new Date(checkOut) : null;
  const nights =
    checkInDate && checkOutDate && checkOutDate > checkInDate
      ? Math.ceil(Math.abs(checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))
      : 1;

  const pricePerNight = property?.pricePerNight || 0;
  const subtotal = nights * pricePerNight;
  const taxesAmount = parseFloat((subtotal * 0.13).toFixed(2));
  const grandTotal = subtotal + taxesAmount;

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName || !email || !phone) {
      setErrorMsg(isEs ? "Por favor ingrese su nombre, correo y teléfono." : "Please complete guest name, email, and phone number.");
      return;
    }

    if (!propertyId || !checkIn || !checkOut) {
      setErrorMsg(isEs ? "Fechas o propiedad no válidas." : "Invalid stay dates or property selection.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId,
          userId: user?.id || null,
          checkIn,
          checkOut,
          guests: guestsParam,
          guestInfo: {
            fullName,
            email,
            phone,
          },
          specialRequests,
          paymentMethod,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.error || (isEs ? "Error al procesar la reserva." : "Booking creation failed. Please check availability."));
        setIsSubmitting(false);
        return;
      }

      router.push(`/booking-confirmation/${data.data.id}`);
    } catch {
      setErrorMsg(isEs ? "Error de conexión con el servidor." : "Connection error. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (isLoadingProperty) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Reserva..." : "Preparing Checkout..."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <Container>
        <div className="mb-8 text-center space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#C89B3C]">
            {isEs ? "RESERVA SEGURA DE LUJO" : "LUXURY DIRECT CHECKOUT"}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#06352A]">
            {isEs ? "Confirmación de Estancia" : "Confirm Your Villa Reservation"}
          </h1>
        </div>

        {errorMsg && (
          <div className="mb-8 max-w-xl mx-auto bg-red-50 border border-red-200 text-red-700 text-xs p-4 rounded-xl font-medium text-center">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Columns: Guest Form & Payment Foundation */}
          <div className="lg:col-span-2 space-y-6">
            <Card variant="light" className="p-8 space-y-6 shadow-sm border-[#C89B3C]/30">
              <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                {isEs ? "1. Información del Titular" : "1. Primary Guest Information"}
              </h2>

              <form id="checkout-form" onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                      {isEs ? "Nombre Completo" : "Full Name"}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      placeholder="Elena Rostova"
                      className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl px-4 py-3 text-xs text-[#06352A] outline-none focus-ring"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                      {isEs ? "Correo Electrónico" : "Email Address"}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="guest@example.com"
                      className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl px-4 py-3 text-xs text-[#06352A] outline-none focus-ring"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                      {isEs ? "Teléfono" : "Phone Number"}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl px-4 py-3 text-xs text-[#06352A] outline-none focus-ring"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                    {isEs ? "Solicitudes Especiales / Requerimientos de Concierge" : "Special Requests / Concierge Requirements"}
                  </label>
                  <textarea
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder={isEs ? "Ej. Traslado en helicóptero, chef privado, alergias..." : "E.g., Airport transfer, chef preferences, dietary requests..."}
                    className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl p-4 text-xs text-[#06352A] outline-none focus-ring"
                  />
                </div>
              </form>
            </Card>

            {/* Payment Guarantee Foundation */}
            <Card variant="light" className="p-8 space-y-4 border-[#C89B3C]/30">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                  {isEs ? "2. Método de Garantía de Reserva" : "2. Reservation Guarantee Method"}
                </h2>
                <span className="text-[10px] font-bold uppercase text-[#C89B3C] bg-[#06352A] px-3 py-1 rounded-full">
                  SSL Secure
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("CREDIT_CARD")}
                  className={`p-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "CREDIT_CARD"
                      ? "border-[#06352A] bg-[#06352A] text-[#FAF8F3]"
                      : "border-[#C89B3C]/30 text-[#06352A]"
                  }`}
                >
                  <Lock className="w-4 h-4 text-[#C89B3C]" />
                  <span>{isEs ? "Tarjeta de Crédito" : "Credit Card Guarantee"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("BANK_TRANSFER")}
                  className={`p-4 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === "BANK_TRANSFER"
                      ? "border-[#06352A] bg-[#06352A] text-[#FAF8F3]"
                      : "border-[#C89B3C]/30 text-[#06352A]"
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-[#C89B3C]" />
                  <span>{isEs ? "Transferencia Bancaria" : "Bank Wire Transfer"}</span>
                </button>
              </div>

              <p className="text-[11px] text-[#5F6368] font-light leading-relaxed pt-2">
                {isEs
                  ? "Su reserva será garantizada con estado PENDING. No se realizarán cargos a tarjetas en este paso de demostración."
                  : "Your reservation will be confirmed with PENDING status. No actual credit card charge is captured during this integration demonstration."}
              </p>
            </Card>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card variant="light" className="p-6 space-y-6 shadow-xl border-[#C89B3C]/30 sticky top-28">
              <h3 className="font-serif text-xl font-bold text-[#06352A] border-b border-[#C89B3C]/15 pb-4">
                {isEs ? "Resumen de Reserva" : "Stay Summary"}
              </h3>

              {property && (
                <div className="space-y-4">
                  {property.heroImage && (
                    <img
                      src={property.heroImage}
                      alt={property.title}
                      className="w-full h-36 object-cover rounded-xl border border-[#C89B3C]/20"
                    />
                  )}
                  <div>
                    <h4 className="font-serif font-bold text-[#06352A] text-lg">{property.title}</h4>
                    <p className="text-xs text-[#5F6368] flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
                      <span>{property.location || property.region || "Costa Rica"}</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Dates & Guests */}
              <div className="space-y-3 bg-[#FAF8F3] p-4 rounded-xl border border-[#C89B3C]/15 text-xs text-[#06352A]">
                <div className="flex justify-between items-center">
                  <span className="text-[#5F6368]">{isEs ? "Entrada:" : "Check-In:"}</span>
                  <span className="font-bold">{checkIn || "Select date"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5F6368]">{isEs ? "Salida:" : "Check-Out:"}</span>
                  <span className="font-bold">{checkOut || "Select date"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5F6368]">{isEs ? "Duración:" : "Nights:"}</span>
                  <span className="font-bold">{nights} {isEs ? "noches" : "nights"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#5F6368]">{isEs ? "Huéspedes:" : "Guests:"}</span>
                  <span className="font-bold">{guestsParam}</span>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-2 text-xs border-t border-[#C89B3C]/15 pt-4">
                <div className="flex justify-between text-[#5F6368]">
                  <span>${pricePerNight.toLocaleString()} x {nights} {isEs ? "noches" : "nights"}</span>
                  <span className="font-semibold text-[#06352A]">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#5F6368]">
                  <span>{isEs ? "Impuestos Costa Rica (13%)" : "Costa Rica IVA Tax (13%)"}</span>
                  <span className="font-semibold text-[#06352A]">${taxesAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-baseline border-t border-[#C89B3C]/20 pt-3 text-base font-bold text-[#06352A]">
                  <span>{isEs ? "Total a Pagar" : "Grand Total"}</span>
                  <span className="font-serif text-2xl text-[#06352A]">${grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Submit CTA Button */}
              <Button
                form="checkout-form"
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2"
              >
                <span>{isSubmitting ? (isEs ? "CONFIRMANDO..." : "CONFIRMING...") : (isEs ? "CONFIRMAR RESERVA" : "CONFIRM RESERVATION")}</span>
                {!isSubmitting && <ArrowRight className="w-4 h-4 text-[#06352A]" />}
              </Button>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">Loading...</p>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
