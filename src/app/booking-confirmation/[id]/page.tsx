"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle, ShieldCheck, Calendar, MapPin, ArrowRight, RefreshCw, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";

export default function BookingConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [booking, setBooking] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      async function fetchBookingConfirmation() {
        try {
          const res = await fetch(`/api/bookings/${id}`);
          const data = await res.json();
          if (data.success && data.data) {
            setBooking(data.data);
          } else {
            setErrorMsg(isEs ? "Reserva no encontrada." : "Booking record not found.");
          }
        } catch {
          setErrorMsg(isEs ? "Error al cargar la confirmación." : "Failed to load booking confirmation.");
        } finally {
          setIsLoading(false);
        }
      }

      fetchBookingConfirmation();
    }
  }, [id, isEs]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Generando Comprobante VIP..." : "Generating Stay Confirmation..."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <Container className="max-w-3xl mx-auto">
        {errorMsg || !booking ? (
          <Card variant="light" className="p-8 text-center space-y-4">
            <p className="text-xs text-red-600 font-medium">{errorMsg || "Booking details unavailable"}</p>
            <Link href="/properties">
              <Button variant="primary" size="md">{isEs ? "EXPLORAR FINCAS" : "EXPLORE VILLA ESTATES"}</Button>
            </Link>
          </Card>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Card variant="light" className="p-8 sm:p-12 space-y-8 shadow-xl border-[#C89B3C]/30 text-center sm:text-left">
              {/* Success Badge */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#C89B3C]/15 pb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
                      {isEs ? "RESERVA CONFIRMADA" : "RESERVATION CONFIRMED"}
                    </span>
                    <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#06352A]">
                      {isEs ? "¡Gracias por su Reserva!" : "Your Costa Rica Villa Reserved"}
                    </h1>
                  </div>
                </div>

                <div className="bg-[#FAF8F3] border border-[#C89B3C]/30 px-4 py-2 rounded-xl text-center">
                  <span className="text-[9px] uppercase text-[#5F6368] block">{isEs ? "Código de Referencia" : "Booking Reference"}</span>
                  <span className="font-mono text-sm font-bold text-[#06352A]">{booking.bookingReference || booking.id.slice(-8).toUpperCase()}</span>
                </div>
              </div>

              {/* Property Details */}
              {booking.property && (
                <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#FAF8F3] p-4 rounded-2xl border border-[#C89B3C]/20">
                  {booking.property.heroImage && (
                    <img
                      src={booking.property.heroImage}
                      alt={booking.property.title}
                      className="w-full sm:w-36 h-24 object-cover rounded-xl border border-[#C89B3C]/20"
                    />
                  )}
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-[#06352A] text-xl">{booking.property.title}</h3>
                    <p className="text-xs text-[#5F6368] flex items-center gap-1 justify-center sm:justify-start">
                      <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
                      <span>{booking.property.location || booking.property.region || "Costa Rica"}</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Specifications Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#FAF8F3] p-6 rounded-2xl border border-[#C89B3C]/20 text-center">
                <div>
                  <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                    {isEs ? "Entrada" : "Check-In"}
                  </span>
                  <span className="font-serif font-bold text-sm text-[#06352A]">{booking.checkIn?.slice(0, 10) || booking.startDate?.slice(0, 10)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                    {isEs ? "Salida" : "Check-Out"}
                  </span>
                  <span className="font-serif font-bold text-sm text-[#06352A]">{booking.checkOut?.slice(0, 10) || booking.endDate?.slice(0, 10)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                    {isEs ? "Huéspedes" : "Guests"}
                  </span>
                  <span className="font-serif font-bold text-sm text-[#06352A]">{booking.guests}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                    {isEs ? "Estado de Pago" : "Payment Status"}
                  </span>
                  <span className="font-serif font-bold text-sm text-[#C89B3C] uppercase">{booking.payment?.status || "CONFIRMED"}</span>
                </div>
              </div>

              {/* Guest & Voucher Confirmation */}
              {booking.guestInfo && (
                <div className="space-y-3">
                  <h3 className="font-serif text-lg font-bold text-[#06352A]">
                    {isEs ? "Datos de la Reserva" : "Registered Guest Details"}
                  </h3>
                  <div className="bg-[#FAF8F3] p-4 rounded-xl border border-[#C89B3C]/15 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#06352A]">
                    <div>
                      <span className="text-[#5F6368] block">{isEs ? "Titular:" : "Guest Name:"}</span>
                      <span className="font-semibold">{booking.guestInfo.fullName}</span>
                    </div>
                    <div>
                      <span className="text-[#5F6368] block">{isEs ? "Correo:" : "Email:"}</span>
                      <span className="font-semibold">{booking.guestInfo.email}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Next Steps Card */}
              <div className="bg-[#06352A] text-[#FAF8F3] p-6 rounded-2xl border border-[#C89B3C]/30 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C89B3C] uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4" />
                  <span>{isEs ? "Próximos Pasos VIP" : "Next Steps"}</span>
                </div>
                <p className="text-xs text-[#E8EFE9]/85 leading-relaxed font-light">
                  {isEs
                    ? "Nuestro equipo de concierge privado se pondrá en contacto para coordinar su itinerario de llegada, traslados y solicitudes especiales."
                    : "Our dedicated private concierge host will reach out to organize your arrival logistics, airport transportation, and culinary preferences."}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#C89B3C]/15">
                <Link href="/account/bookings" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full flex items-center justify-center gap-2">
                    <span>{isEs ? "VER EN MI CUENTA" : "VIEW IN MY ACCOUNT"}</span>
                    <ArrowRight className="w-4 h-4 text-[#06352A]" />
                  </Button>
                </Link>

                <Link href="/properties" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full text-[#06352A] border-[#06352A]/30">
                    {isEs ? "VOLVER A FINCAS" : "RETURN TO PROPERTIES"}
                  </Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        )}
      </Container>
    </div>
  );
}
