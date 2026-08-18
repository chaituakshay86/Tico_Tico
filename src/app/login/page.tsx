"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck, Compass } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !email.includes("@")) {
      setError(isEs ? "Por favor ingrese un correo electrónico válido." : "Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError(isEs ? "Por favor ingrese su contraseña." : "Please enter your password.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || (isEs ? "Credenciales inválidas. Verifique su correo y contraseña." : "Invalid email or password. Please try again."));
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
    <div className="relative min-h-screen pt-28 pb-24 text-[#1E1E1E] flex flex-col justify-center overflow-hidden">
      {/* Full-Screen Cinematic Luxury Resort Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/luxury-resort-bg.jpg')" }}
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        {/* Soft Dark Emerald & Warm Golden Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06352A]/80 via-[#06352A]/65 to-[#041E18]/85 backdrop-blur-[2px]" />
      </div>

      {/* Login Form Container */}
      <Container className="relative z-10 max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card
            variant="light"
            className="p-8 sm:p-10 space-y-6 shadow-2xl bg-[#FAF8F3]/95 backdrop-blur-xl border border-[#C89B3C]/40 rounded-[28px]"
          >
            {/* Header Badge & Title */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C89B3C]">
                <Compass className="w-3.5 h-3.5" />
                <span>{isEs ? "ACCESO VIP" : "VIP ACCESS"}</span>
              </div>
              <h1 className="font-serif text-3xl font-bold text-[#06352A]">
                {isEs ? "Iniciar Sesión en TicoTico" : "Welcome Back to TicoTico"}
              </h1>
              <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                {isEs
                  ? "Ingrese sus credenciales para acceder a sus reservas e itinerarios curados."
                  : "Access your private villa bookings, concierge itineraries, and member privileges."}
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

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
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

              {/* Remember Me */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-[#5F6368]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded accent-[#06352A]"
                  />
                  <span>{isEs ? "Recordarme" : "Remember this session"}</span>
                </label>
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
                  <span>{isLoading ? (isEs ? "AUTENTICANDO..." : "AUTHENTICATING...") : (isEs ? "INICIAR SESIÓN" : "SIGN IN")}</span>
                  {!isLoading && <ArrowRight className="w-4 h-4 text-[#06352A]" />}
                </Button>
              </div>
            </form>

            {/* Footer Links */}
            <div className="border-t border-[#C89B3C]/20 pt-6 text-center space-y-3">
              <p className="text-xs text-[#5F6368]">
                {isEs ? "¿No tiene una cuenta aún?" : "Don't have a membership account yet?"}{" "}
                <Link href="/register" className="font-bold text-[#06352A] underline hover:text-[#C89B3C] transition-colors">
                  {isEs ? "Registrarse" : "Create Account"}
                </Link>
              </p>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#5F6368]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>{isEs ? "Conexión Segura SSL 256-Bit" : "Protected by 256-bit SSL Encryption"}</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </Container>
    </div>
  );
}
