"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, ArrowRight, RefreshCw, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";
import AccountNav from "@/components/AccountNav";

export default function BookingsPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (user?.id) {
      async function fetchBookings() {
        try {
          const res = await fetch(`/api/users/${user?.id}/bookings`);
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setBookings(data.data);
          }
        } catch (err) {
          console.error("Failed to fetch bookings:", err);
        } finally {
          setIsLoading(false);
        }
      }

      fetchBookings();
    }
  }, [user, authLoading, router]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Reservas..." : "Loading Bookings..."}</p>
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
            <div>
              <h1 className="font-serif text-3xl font-bold text-[#06352A]">
                {isEs ? "Historial de Reservas" : "Villa Booking History"}
              </h1>
              <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                {isEs
                  ? "Consulte sus itinerarios, fechas de estancia y comprobantes de reserva."
                  : "Review stay dates, guest counts, and booking confirmations for your stays in Costa Rica."}
              </p>
            </div>

            {bookings.length === 0 ? (
              <Card variant="light" className="p-12 text-center space-y-4 max-w-lg mx-auto shadow-sm">
                <div className="w-12 h-12 rounded-full bg-[#06352A]/10 text-[#C89B3C] flex items-center justify-center mx-auto">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#06352A]">
                  {isEs ? "No Tiene Reservas Registradas" : "No Villa Bookings Found"}
                </h3>
                <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                  {isEs
                    ? "Comience a planificar su próxima experiencia de lujo en las residencias exclusivas de TicoTico."
                    : "Begin exploring our private beachfront and rainforest estates across Costa Rica."}
                </p>
                <Link href="/properties">
                  <Button variant="primary" size="md">
                    {isEs ? "EXPLORAR FINCAS" : "EXPLORE ESTATES"}
                  </Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <motion.div key={b.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    <Card variant="light" className="p-6 flex flex-col md:flex-row justify-between items-stretch gap-6 shadow-sm hover:shadow-md transition-all">
                      {b.property?.heroImage && (
                        <img
                          src={b.property.heroImage}
                          alt={b.property.title}
                          className="w-full md:w-36 h-28 object-cover rounded-xl border border-[#C89B3C]/20"
                        />
                      )}

                      <div className="flex-grow space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="bg-[#06352A] text-[#FAF8F3] text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                            {b.status}
                          </span>
                          <span className="text-[10px] font-mono text-[#5F6368]">Ref: {b.id.slice(-8).toUpperCase()}</span>
                        </div>

                        <h3 className="font-serif text-xl font-bold text-[#06352A]">{b.property?.title || "Luxury Residence"}</h3>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-[#5F6368]">
                          <div>
                            <span className="text-[10px] uppercase block text-[#5F6368]">{isEs ? "Entrada" : "Check-In"}</span>
                            <span className="font-medium text-[#06352A]">{b.startDate?.slice(0, 10)}</span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase block text-[#5F6368]">{isEs ? "Salida" : "Check-Out"}</span>
                            <span className="font-medium text-[#06352A]">{b.endDate?.slice(0, 10)}</span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase block text-[#5F6368]">{isEs ? "Huéspedes" : "Guests"}</span>
                            <span className="font-medium text-[#06352A]">{b.guestsCount}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-[#C89B3C]/15 pt-4 md:pt-0 md:pl-6">
                        <span className="font-serif text-2xl font-bold text-[#06352A]">
                          ${b.totalAmount?.toLocaleString() || b.payment?.amount?.toLocaleString() || "0"}
                        </span>

                        <Link href={`/account/bookings/${b.id}`}>
                          <Button variant="secondary" size="sm" className="flex items-center gap-1">
                            <span>{isEs ? "DETALLES" : "DETAILS"}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#C89B3C]" />
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
