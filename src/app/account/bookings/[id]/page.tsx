"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, ShieldCheck, ArrowLeft, RefreshCw, MapPin, Users, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";
import AccountNav from "@/components/AccountNav";

export default function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [booking, setBooking] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (id) {
      async function fetchBookingDetail() {
        try {
          const res = await fetch(`/api/bookings/${id}`);
          const data = await res.json();
          if (data.success && data.data) {
            setBooking(data.data);
          } else {
            setErrorMsg(data.error || (isEs ? "Reserva no encontrada." : "Booking details not found."));
          }
        } catch {
          setErrorMsg(isEs ? "Error al cargar los detalles de la reserva." : "Failed to load booking details.");
        } finally {
          setIsLoading(false);
        }
      }

      fetchBookingDetail();
    }
  }, [id, user, authLoading, router, isEs]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Reserva..." : "Loading Booking Details..."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <AccountNav />
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between">
              <Link href="/account/bookings" className="inline-flex items-center gap-1.5 text-xs text-[#06352A] font-bold uppercase tracking-wider hover:text-[#C89B3C] focus-ring">
                <ArrowLeft className="w-4 h-4" />
                <span>{isEs ? "Volver a Reservas" : "Back to Bookings"}</span>
              </Link>
            </div>

            {errorMsg || !booking ? (
              <Card variant="light" className="p-8 text-center space-y-4">
                <p className="text-xs text-red-600 font-medium">{errorMsg || "Booking unavailable"}</p>
                <Link href="/account/bookings">
                  <Button variant="primary" size="sm">{isEs ? "VER TODAS LAS RESERVAS" : "VIEW ALL BOOKINGS"}</Button>
                </Link>
              </Card>
            ) : (
              <Card variant="light" className="p-8 space-y-6 shadow-sm border-[#C89B3C]/30">
                {/* Header Information */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#C89B3C]/15 pb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-[#06352A] text-[#FAF8F3] text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                        {booking.status}
                      </span>
                      <span className="text-xs font-mono text-[#5F6368]">Ref: {booking.id.slice(-8).toUpperCase()}</span>
                    </div>
                    <h1 className="font-serif text-3xl font-bold text-[#06352A]">
                      {booking.property?.title || "Luxury Villa Reserve"}
                    </h1>
                  </div>

                  <div className="text-left md:text-right">
                    <span className="text-[10px] uppercase text-[#5F6368] block">{isEs ? "Monto Total" : "Total Stay Value"}</span>
                    <span className="font-serif text-3xl font-bold text-[#06352A]">
                      ${booking.totalAmount?.toLocaleString() || booking.payment?.amount?.toLocaleString() || "0"}
                    </span>
                  </div>
                </div>

                {/* Property Card */}
                {booking.property && (
                  <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#FAF8F3] p-4 rounded-2xl border border-[#C89B3C]/20">
                    {booking.property.heroImage && (
                      <img
                        src={booking.property.heroImage}
                        alt={booking.property.title}
                        className="w-full sm:w-32 h-24 object-cover rounded-xl border border-[#C89B3C]/20"
                      />
                    )}
                    <div className="space-y-1 text-center sm:text-left">
                      <h3 className="font-serif font-bold text-[#06352A] text-lg">{booking.property.title}</h3>
                      <p className="text-xs text-[#5F6368] flex items-center justify-center sm:justify-start gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
                        <span>{booking.property.location || booking.property.region || "Costa Rica"}</span>
                      </p>
                    </div>
                  </div>
                )}

                {/* Stay Specifications */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#FAF8F3] p-6 rounded-2xl border border-[#C89B3C]/20 text-center">
                  <div>
                    <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                      {isEs ? "Entrada" : "Check-In"}
                    </span>
                    <span className="font-serif font-bold text-sm text-[#06352A]">{booking.startDate?.slice(0, 10)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                      {isEs ? "Salida" : "Check-Out"}
                    </span>
                    <span className="font-serif font-bold text-sm text-[#06352A]">{booking.endDate?.slice(0, 10)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                      {isEs ? "Huéspedes" : "Guests"}
                    </span>
                    <span className="font-serif font-bold text-sm text-[#06352A]">{booking.guestsCount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#5F6368] uppercase block tracking-wider font-medium">
                      {isEs ? "Pago" : "Payment Status"}
                    </span>
                    <span className="font-serif font-bold text-sm text-[#C89B3C] uppercase">{booking.payment?.status || "CONFIRMED"}</span>
                  </div>
                </div>

                {/* Guest Details */}
                {booking.guestInfo && (
                  <div className="space-y-3 pt-2">
                    <h3 className="font-serif text-lg font-bold text-[#06352A]">
                      {isEs ? "Información del Titular" : "Primary Guest Information"}
                    </h3>
                    <div className="bg-[#FAF8F3] p-4 rounded-xl border border-[#C89B3C]/15 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#06352A]">
                      <div>
                        <span className="text-[#5F6368] block">{isEs ? "Nombre:" : "Name:"}</span>
                        <span className="font-semibold">{booking.guestInfo.firstName} {booking.guestInfo.lastName}</span>
                      </div>
                      <div>
                        <span className="text-[#5F6368] block">{isEs ? "Correo:" : "Email:"}</span>
                        <span className="font-semibold">{booking.guestInfo.email}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Voucher Confirmation Footer */}
                <div className="border-t border-[#C89B3C]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#06352A] font-semibold">
                    <CheckCircle className="w-4 h-4 text-[#C89B3C]" />
                    <span>{isEs ? "Comprobante VIP Confirmado" : "Official TicoTico Stay Voucher Issued"}</span>
                  </div>

                  <Link href="/properties">
                    <Button variant="outline" size="sm" className="text-[#06352A] border-[#06352A]/30">
                      {isEs ? "RESERVAR OTRA FINCA" : "BOOK ANOTHER VILLA"}
                    </Button>
                  </Link>
                </div>
              </Card>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
