"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Check, CheckCheck, RefreshCw, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";
import AccountNav from "@/components/AccountNav";

export default function NotificationsPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [notifications, setNotifications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (token) {
      async function fetchNotifications() {
        try {
          const res = await fetch("/api/notifications", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setNotifications(data.data);
          } else {
            setErrorMsg(data.error || (isEs ? "Error al cargar notificaciones." : "Failed to load notifications."));
          }
        } catch {
          setErrorMsg(isEs ? "Error de conexión." : "Connection error.");
        } finally {
          setIsLoading(false);
        }
      }

      fetchNotifications();
    } else {
      setIsLoading(false);
    }
  }, [user, token, authLoading, router, isEs]);

  const handleMarkAsRead = async (id: string) => {
    try {
      const res = await fetch(`/api/notifications/${id}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setNotifications((prev) =>
          prev.map((n) => (n.id === id ? { ...n, read: true } : n))
        );
      }
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Notificaciones..." : "Loading Notifications..."}</p>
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
                {isEs ? "Notificaciones de Cuenta" : "Account Notifications"}
              </h1>
              <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                {isEs
                  ? "Avisos de confirmación de reservas, itinerarios de concierge y actualizaciones."
                  : "Stay confirmation alerts, concierge itinerary updates, and VIP account notifications."}
              </p>
            </div>

            {errorMsg ? (
              <Card variant="light" className="p-8 text-center space-y-4">
                <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
              </Card>
            ) : notifications.length === 0 ? (
              <Card variant="light" className="p-12 text-center space-y-4 max-w-lg mx-auto shadow-sm">
                <div className="w-12 h-12 rounded-full bg-[#06352A]/10 text-[#C89B3C] flex items-center justify-center mx-auto">
                  <Bell className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#06352A]">
                  {isEs ? "Sin Notificaciones Nuevas" : "No Notifications Found"}
                </h3>
                <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                  {isEs
                    ? "No tiene notificaciones pendientes en su cuenta en este momento."
                    : "You have no unread stay alerts or notifications at this moment."}
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {notifications.map((n) => (
                  <motion.div key={n.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                    <Card
                      variant="light"
                      className={`p-6 flex items-start justify-between gap-4 transition-all ${
                        !n.read ? "border-l-4 border-l-[#C89B3C] bg-[#FFFFFF]" : "opacity-80 bg-[#FAF8F3]"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-sm text-[#06352A]">{n.title}</span>
                          {!n.read && (
                            <span className="bg-[#C89B3C] text-[#06352A] text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                              {isEs ? "Nuevo" : "New"}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5F6368] font-light leading-relaxed">{n.message}</p>
                        <span className="text-[10px] text-[#5F6368] block pt-1">
                          {n.createdAt ? new Date(n.createdAt).toLocaleDateString() : ""}
                        </span>
                      </div>

                      {!n.read && (
                        <button
                          type="button"
                          onClick={() => handleMarkAsRead(n.id)}
                          className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#C89B3C] hover:text-[#06352A] focus-ring p-2 rounded-lg"
                        >
                          <Check className="w-4 h-4" />
                          <span className="hidden sm:inline">{isEs ? "Marcar Leído" : "Mark Read"}</span>
                        </button>
                      )}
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
