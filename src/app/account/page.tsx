"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, User, Bell, ArrowRight, ShieldCheck, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";
import AccountNav from "@/components/AccountNav";

export default function AccountDashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [bookingsCount, setBookingsCount] = useState<number>(0);
  const [recentBooking, setRecentBooking] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (user?.id) {
      async function fetchUserBookings() {
        try {
          const res = await fetch(`/api/users/${user?.id}/bookings`);
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setBookingsCount(data.count);
            if (data.data.length > 0) {
              setRecentBooking(data.data[0]);
            }
          }
        } catch (err) {
          console.error("Failed to fetch bookings:", err);
        } finally {
          setIsLoading(false);
        }
      }

      fetchUserBookings();
    }
  }, [user, authLoading, router]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Cuenta VIP..." : "Loading Account..."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1">
            <AccountNav />
          </div>

          {/* Main Dashboard Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Header Welcome Card */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <Card variant="light" className="p-8 bg-[#06352A] text-[#FAF8F3] border-[#C89B3C]/30 shadow-xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C89B3C]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                  <span>{isEs ? "PERFIL DE HUÉSPED VIP" : "VIP GUEST PROFILE"}</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold">
                  {isEs ? `Bienvenido de nuevo, ${user?.name}` : `Welcome back, ${user?.name}`}
                </h1>
                <p className="text-xs sm:text-sm text-[#E8EFE9]/80 font-light leading-relaxed max-w-2xl">
                  {isEs
                    ? "Gestione sus reservas de fincas exclusivas, solicite servicios de concierge y mantenga sus itinerarios sincronizados."
                    : "Manage your private villa reservations, review concierge additions, and coordinate your itineraries in Costa Rica."}
                </p>
              </Card>
            </motion.div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Card variant="light" className="p-6 space-y-2">
                <span className="text-[10px] text-[#5F6368] uppercase tracking-wider block font-medium">
                  {isEs ? "Reservas Activas" : "Total Bookings"}
                </span>
                <span className="font-serif text-3xl font-bold text-[#06352A] block">{bookingsCount}</span>
                <Link href="/account/bookings" className="text-[11px] text-[#C89B3C] font-bold uppercase tracking-wider hover:underline inline-block pt-1">
                  {isEs ? "Ver Reservas" : "View History"} &rarr;
                </Link>
              </Card>

              <Card variant="light" className="p-6 space-y-2">
                <span className="text-[10px] text-[#5F6368] uppercase tracking-wider block font-medium">
                  {isEs ? "Estado de Cuenta" : "Membership Tier"}
                </span>
                <span className="font-serif text-2xl font-bold text-[#06352A] block">{user?.role || "GUEST"}</span>
                <span className="text-[11px] text-[#5F6368] block">{isEs ? "Membresía Activa" : "Active Recognition"}</span>
              </Card>

              <Card variant="light" className="p-6 space-y-2">
                <span className="text-[10px] text-[#5F6368] uppercase tracking-wider block font-medium">
                  {isEs ? "Asistencia Concierge" : "VIP Concierge"}
                </span>
                <span className="font-serif text-base font-bold text-[#06352A] block">24/7 Priority Desk</span>
                <a href="mailto:reservations@ticoticocostarica.com" className="text-[11px] text-[#C89B3C] font-bold uppercase tracking-wider hover:underline block pt-1">
                  {isEs ? "Contactar Concierge" : "Contact Desk"} &rarr;
                </a>
              </Card>
            </div>

            {/* Recent Booking Card */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                {isEs ? "Última Reserva" : "Recent Stay"}
              </h2>

              {recentBooking ? (
                <Card variant="light" className="p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#06352A] text-[#FAF8F3] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                        {recentBooking.status}
                      </span>
                      <span className="text-xs text-[#5F6368] font-mono">Ref: {recentBooking.id.slice(-8).toUpperCase()}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#06352A]">
                      {recentBooking.property?.title || "Luxury Residence"}
                    </h3>
                    <p className="text-xs text-[#5F6368]">
                      {recentBooking.startDate?.slice(0, 10)} &rarr; {recentBooking.endDate?.slice(0, 10)} • {recentBooking.guestsCount} {isEs ? "Huéspedes" : "Guests"}
                    </p>
                  </div>

                  <Link href={`/account/bookings/${recentBooking.id}`}>
                    <Button variant="secondary" size="sm" className="flex items-center gap-2">
                      <span>{isEs ? "VER DETALLES" : "VIEW DETAILS"}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C]" />
                    </Button>
                  </Link>
                </Card>
              ) : (
                <Card variant="light" className="p-8 text-center space-y-4">
                  <p className="text-xs text-[#5F6368] font-light">
                    {isEs ? "No tiene reservas registradas actualmente." : "You do not have any villa reservations at this moment."}
                  </p>
                  <Link href="/properties">
                    <Button variant="primary" size="md">
                      {isEs ? "EXPLORAR FINCAS" : "EXPLORE ESTATES"}
                    </Button>
                  </Link>
                </Card>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
