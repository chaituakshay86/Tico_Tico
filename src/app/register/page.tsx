"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, User as UserIcon, Phone, ArrowRight, ShieldCheck, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || name.trim().length < 2) {
      setError(isEs ? "Por favor ingrese su nombre completo." : "Please enter your full name.");
      return;
    }

    if (!email || !email.includes("@")) {
      setError(isEs ? "Por favor ingrese un correo electrónico válido." : "Please enter a valid email address.");
      return;
    }

    if (!password || password.length < 8) {
      setError(isEs ? "La contraseña debe tener al menos 8 caracteres." : "Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError(isEs ? "Las contraseñas no coinciden." : "Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || (isEs ? "No se pudo completar el registro. Intente nuevamente." : "Registration failed. Please try again."));
        setIsLoading(false);
        return;
      }

      login(data.token, data.user);
      router.push("/properties");
    } catch {
      setError(isEs ? "Error de conexión. Intente nuevamente." : "Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-24 pb-24 text-[#1E1E1E] flex flex-col justify-center">
      <Container className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card variant="light" className="p-8 sm:p-10 space-y-6 shadow-xl border-[#C89B3C]/30">
            {/* Header Badge & Title */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C89B3C]">
                <Compass className="w-3.5 h-3.5" />
                <span>{isEs ? "NUEVA MEMBRESÍA" : "NEW MEMBERSHIP"}</span>
              </div>
              <h1 className="font-serif text-3xl font-bold text-[#06352A]">
                {isEs ? "Únase a TicoTico" : "Join TicoTico Costa Rica"}
              </h1>
              <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                {isEs
                  ? "Cree su cuenta para acceder a tarifas directas, servicios de concierge e itinerarios VIP."
                  : "Create your guest profile to unlock direct rates, private itineraries, and VIP concierge privileges."}
              </p>
            </div>

            {/* Error Notification */}
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-red-50 border border-red-200 text-red-700 text-xs p-3.5 rounded-xl font-medium"
              >
                {error}
              </motion.div>
            )}

            {/* Register Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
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
                    placeholder="Elena Rostova"
                    required
                    className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl pl-10 pr-4 py-3 text-xs text-[#06352A] outline-none transition-all focus-ring"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                  {isEs ? "Correo Electrónico" : "Email Address"}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#C89B3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@example.com"
                    required
                    className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl pl-10 pr-4 py-3 text-xs text-[#06352A] outline-none transition-all focus-ring"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                  {isEs ? "Teléfono (Opcional)" : "Phone Number (Optional)"}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#C89B3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl pl-10 pr-4 py-3 text-xs text-[#06352A] outline-none transition-all focus-ring"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                  {isEs ? "Contraseña" : "Password"}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#C89B3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl pl-10 pr-10 py-3 text-xs text-[#06352A] outline-none transition-all focus-ring"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5F6368] hover:text-[#06352A] focus-ring"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#06352A] block">
                  {isEs ? "Confirmar Contraseña" : "Confirm Password"}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#C89B3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 focus:border-[#06352A] rounded-xl pl-10 pr-4 py-3 text-xs text-[#06352A] outline-none transition-all focus-ring"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <span>{isLoading ? (isEs ? "CREANDO CUENTA..." : "CREATING PROFILE...") : (isEs ? "REGISTRARSE" : "CREATE MEMBERSHIP ACCOUNT")}</span>
                  {!isLoading && <ArrowRight className="w-4 h-4 text-[#06352A]" />}
                </Button>
              </div>
            </form>

            {/* Footer Links */}
            <div className="border-t border-[#C89B3C]/20 pt-6 text-center space-y-3">
              <p className="text-xs text-[#5F6368]">
                {isEs ? "¿Ya tiene una cuenta?" : "Already have a guest account?"}{" "}
                <Link href="/login" className="font-bold text-[#06352A] underline hover:text-[#C89B3C] transition-colors">
                  {isEs ? "Iniciar Sesión" : "Sign In"}
                </Link>
              </p>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#5F6368]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>{isEs ? "Protección de datos garantizada" : "Protected by 256-bit SSL Encryption"}</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
}
