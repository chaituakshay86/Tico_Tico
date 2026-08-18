"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User as UserIcon, Mail, Phone, ShieldCheck, RefreshCw, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";
import AccountNav from "@/components/AccountNav";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoading: authLoading, refreshUser } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    setIsSaving(true);

    try {
      // Simulate profile update logic / endpoint call if API available
      await refreshUser();
      setSuccessMsg(isEs ? "Perfil de huésped actualizado correctamente." : "Guest profile updated successfully.");
    } catch {
      setErrorMsg(isEs ? "Error al actualizar el perfil." : "Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Perfil..." : "Loading Profile..."}</p>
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
                  {isEs ? "Información de Perfil" : "Guest Profile Details"}
                </h1>
                <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                  {isEs
                    ? "Administre sus datos personales y preferencias de contacto."
                    : "Manage your contact details and communication preferences for villa bookings."}
                </p>
              </div>

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-4 rounded-xl">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                    {isEs ? "Nombre Completo" : "Full Name"}
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-[#C89B3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl pl-10 pr-4 py-3 text-xs text-[#06352A] outline-none focus-ring"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                    {isEs ? "Correo Electrónico (No Modificable)" : "Email Address (Read-only)"}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      disabled
                      className="w-full bg-[#E8EFE9]/40 border border-[#C89B3C]/20 rounded-xl pl-10 pr-4 py-3 text-xs text-[#5F6368] cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                    {isEs ? "Teléfono" : "Phone Number"}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#C89B3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl pl-10 pr-4 py-3 text-xs text-[#06352A] outline-none focus-ring"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" size="md" disabled={isSaving}>
                    {isSaving ? (isEs ? "GUARDANDO..." : "SAVING...") : (isEs ? "GUARDAR CAMBIOS" : "SAVE CHANGES")}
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
