"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Settings, ShieldCheck, Bell, Globe, RefreshCw, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";
import AccountNav from "@/components/AccountNav";

export default function SettingsPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { lang, setLang } = useLanguage();
  const isEs = lang === "es";

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSuccessMsg(isEs ? "Preferencias de cuenta guardadas." : "Account preferences saved successfully.");
    }, 400);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Configuración..." : "Loading Settings..."}</p>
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
            <Card variant="light" className="p-8 sm:p-10 space-y-6 shadow-sm border-[#C89B3C]/30">
              <div>
                <h1 className="font-serif text-3xl font-bold text-[#06352A]">
                  {isEs ? "Configuración de la Cuenta" : "Account Settings & Preferences"}
                </h1>
                <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                  {isEs
                    ? "Gestione su idioma preferido y las preferencias de notificación de reservas."
                    : "Manage your preferred portal language and stay notification channels."}
                </p>
              </div>

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="space-y-6 max-w-lg">
                {/* Language Preference */}
                <div className="space-y-3 border-b border-[#C89B3C]/15 pb-6">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#C89B3C]" />
                    <label className="text-xs font-bold uppercase tracking-wider text-[#06352A]">
                      {isEs ? "Idioma Preferido" : "Portal Language Preference"}
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setLang("en")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                        lang === "en"
                          ? "bg-[#06352A] text-[#FAF8F3] border-[#06352A]"
                          : "bg-[#FAF8F3] text-[#06352A] border-[#C89B3C]/30"
                      }`}
                    >
                      English (EN)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang("es")}
                      className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                        lang === "es"
                          ? "bg-[#06352A] text-[#FAF8F3] border-[#06352A]"
                          : "bg-[#FAF8F3] text-[#06352A] border-[#C89B3C]/30"
                      }`}
                    >
                      Español (ES)
                    </button>
                  </div>
                </div>

                {/* Notifications Channels */}
                <div className="space-y-4 border-b border-[#C89B3C]/15 pb-6">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#C89B3C]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#06352A]">
                      {isEs ? "Canales de Notificación" : "Stay Alert Channels"}
                    </span>
                  </div>

                  <label className="flex items-center justify-between p-3.5 bg-[#FAF8F3] rounded-xl border border-[#C89B3C]/20 text-xs text-[#06352A] cursor-pointer">
                    <span>{isEs ? "Notificaciones por Correo" : "Email Confirmations & Itineraries"}</span>
                    <input
                      type="checkbox"
                      checked={emailNotifications}
                      onChange={(e) => setEmailNotifications(e.target.checked)}
                      className="accent-[#06352A]"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3.5 bg-[#FAF8F3] rounded-xl border border-[#C89B3C]/20 text-xs text-[#06352A] cursor-pointer">
                    <span>{isEs ? "Avisos por WhatsApp / SMS" : "WhatsApp / SMS Concierge Alerts"}</span>
                    <input
                      type="checkbox"
                      checked={smsNotifications}
                      onChange={(e) => setSmsNotifications(e.target.checked)}
                      className="accent-[#06352A]"
                    />
                  </label>
                </div>

                <div>
                  <Button type="submit" variant="primary" size="md" disabled={isSaving}>
                    {isSaving ? (isEs ? "GUARDANDO..." : "SAVING...") : (isEs ? "GUARDAR PREFERENCIAS" : "SAVE PREFERENCES")}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
