"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Compass,
  Sparkles,
  MessageSquare,
  AlertCircle,
  Loader2,
  Building,
  Calendar,
  Globe,
  ArrowRight,
  Headphones,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  // Form States
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "Property Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);

  // Field Validation
  const validateForm = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.fullName.trim()) {
      errs.fullName = isEs
        ? "Por favor ingrese su nombre completo."
        : "Full name is required.";
    }

    if (!formData.email.trim()) {
      errs.email = isEs
        ? "Por favor ingrese su correo electrónico."
        : "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = isEs
        ? "Por favor ingrese una dirección de correo válida."
        : "Please enter a valid email address.";
    }

    if (!formData.inquiryType) {
      errs.inquiryType = isEs
        ? "Por favor seleccione un tipo de consulta."
        : "Please select an inquiry type.";
    }

    if (!formData.message.trim()) {
      errs.message = isEs
        ? "Por favor ingrese su mensaje."
        : "Message is required.";
    } else if (formData.message.trim().length < 10) {
      errs.message = isEs
        ? "El mensaje debe tener al menos 10 caracteres."
        : "Message must be at least 10 characters long.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    if (!validateForm()) {
      setGeneralError(
        isEs
          ? "Por favor corregir los errores marcados abajo."
          : "Please correct the highlighted errors below before submitting."
      );
      return;
    }

    setIsLoading(true);

    // Simulate luxury concierge form submission state
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setSubmitted(false);
    setIsLoading(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      inquiryType: "Property Inquiry",
      message: "",
    });
    setErrors({});
    setGeneralError(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E1E1E] selection:bg-[#C89B3C] selection:text-[#06352A]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[520px] lg:min-h-[600px] w-full flex items-center justify-center overflow-hidden pt-28 pb-16 border-b border-[#C89B3C]/20">
        {/* Background Visual */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=90"
            alt="TicoTico luxury oceanfront sanctuary in Costa Rica"
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
          />
          {/* Dual Gradient Overlays for High Contrast & Luxury Aesthetic */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06352A]/95 via-[#06352A]/85 to-[#0B4D3B]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06352A] via-transparent to-black/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C89B3C] backdrop-blur-md mb-6 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{isEs ? "CONCIERGE PRIVADO 24/7" : "24/7 VIP CONCIERGE DESK"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#FAF8F3] leading-[1.1]"
          >
            {isEs ? "Contacto TicoTico" : "Get in Touch"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-[#E8EFE9]/90 max-w-2xl mx-auto mt-6 leading-relaxed font-light"
          >
            {isEs
              ? "Ya sea para consultar sobre una residencia privada, coordinar transporte en aviación o diseñar su itinerario personalizado en Costa Rica, nuestro equipo concierge está a su disposición."
              : "Whether inquiring about an exclusive private sanctuary, arranging tailored aviation transfers, or designing a custom Costa Rican itinerary, our dedicated concierge desk is at your service."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#FAF8F3]/80 font-medium"
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C89B3C]" />
              <span>{isEs ? "Respuesta en menos de 2 horas" : "Guaranteed response within 2 hours"}</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#C89B3C]/50 hidden sm:block" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C89B3C]" />
              <span>{isEs ? "Protocolo de Privacidad NDA" : "Strict NDA Client Privacy"}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CONTACT INFORMATION GRID */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: VIP Concierge Desk */}
          <div className="bg-[#FFFFFF] p-7 rounded-[24px] border border-[#C89B3C]/25 shadow-[0_10px_30px_rgba(6,53,42,0.06)] hover:border-[#C89B3C] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-[#06352A] border border-[#C89B3C]/40 flex items-center justify-center text-[#C89B3C] mb-5 group-hover:scale-105 transition-transform">
              <Headphones className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C] block mb-1">
              {isEs ? "CONCIERGE PRIVADO" : "VIP CONCIERGE DESK"}
            </span>
            <h3 className="font-serif text-xl font-bold text-[#06352A] mb-2">
              {isEs ? "Atención Personalizada" : "Personal Estate Hosts"}
            </h3>
            <p className="text-xs text-[#5F6368] leading-relaxed">
              {isEs
                ? "Asistentes dedicados para itinerarios de vuelo, chefs privados y solicitudes VIP."
                : "Dedicated specialists for flight logistics, chef provisioning, and custom requests."}
            </p>
          </div>

          {/* Card 2: Email */}
          <div className="bg-[#FFFFFF] p-7 rounded-[24px] border border-[#C89B3C]/25 shadow-[0_10px_30px_rgba(6,53,42,0.06)] hover:border-[#C89B3C] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-[#06352A] border border-[#C89B3C]/40 flex items-center justify-center text-[#C89B3C] mb-5 group-hover:scale-105 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C] block mb-1">
              {isEs ? "CORREO ELECTRÓNICO" : "DIRECT EMAIL"}
            </span>
            <h3 className="font-serif text-xl font-bold text-[#06352A] mb-2 font-mono text-sm sm:text-base">
              concierge@ticoticocostarica.com
            </h3>
            <p className="text-xs text-[#5F6368] leading-relaxed">
              {isEs
                ? "Atención prioritaria 24/7 para consultas de reservas y estadías."
                : "24/7 priority inbox for reservation inquiries & guest communications."}
            </p>
          </div>

          {/* Card 3: Phone */}
          <div className="bg-[#FFFFFF] p-7 rounded-[24px] border border-[#C89B3C]/25 shadow-[0_10px_30px_rgba(6,53,42,0.06)] hover:border-[#C89B3C] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-[#06352A] border border-[#C89B3C]/40 flex items-center justify-center text-[#C89B3C] mb-5 group-hover:scale-105 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C] block mb-1">
              {isEs ? "LÍNEA DIRECTA VIP" : "VIP DIRECT PHONE"}
            </span>
            <h3 className="font-serif text-xl font-bold text-[#06352A] mb-1">
              +1 (800) 555-TICO
            </h3>
            <p className="text-xs font-medium text-[#06352A]/80 mb-2">
              +506 2654-8000 (Costa Rica HQ)
            </p>
            <p className="text-xs text-[#5F6368] leading-relaxed">
              {isEs ? "Disponible 24 horas al día, 7 días a la semana." : "Direct access to our senior luxury reservation team."}
            </p>
          </div>

          {/* Card 4: Location & Hours */}
          <div className="bg-[#FFFFFF] p-7 rounded-[24px] border border-[#C89B3C]/25 shadow-[0_10px_30px_rgba(6,53,42,0.06)] hover:border-[#C89B3C] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-[#06352A] border border-[#C89B3C]/40 flex items-center justify-center text-[#C89B3C] mb-5 group-hover:scale-105 transition-transform">
              <MapPin className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C] block mb-1">
              {isEs ? "UBICACIÓN Y HORARIOS" : "LOCATION & HOURS"}
            </span>
            <h3 className="font-serif text-lg font-bold text-[#06352A] mb-1">
              Peninsula Papagayo
            </h3>
            <p className="text-xs text-[#5F6368] mb-2 font-light">
              Papagayo Marina Center, Suite 402, Guanacaste, Costa Rica
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#06352A] bg-[#06352A]/5 px-2.5 py-1 rounded-md">
              <Clock className="w-3 h-3 text-[#C89B3C]" />
              <span>{isEs ? "24/7 - 365 Días al Año" : "24/7 - 365 Days Year-Round"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN SECTION: FORM + VISUAL SENSE OF PLACE */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: SENSE OF PLACE & VISUAL BRAND STORY (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
                <Compass className="w-4 h-4 text-[#C89B3C]" />
                <span>{isEs ? "ESPÍRITU DE COSTA RICA" : "THE SPIRIT OF COSTA RICA"}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#06352A] leading-tight">
                {isEs ? "Un Refugio Diseñado a Su Medida" : "A Sanctuary Crafted for Your Journey"}
              </h2>
              <p className="text-sm text-[#5F6368] leading-relaxed font-light">
                {isEs
                  ? "Desde los acantilados panorámicos de Península Papagayo hasta las selvas vírgenes de Manuel Antonio y las playas de Santa Teresa, TicoTico garantiza una experiencia de hospitalidad inigualable."
                  : "From the dramatic clifftops of Peninsula Papagayo to the bio-diverse rainforests of Manuel Antonio and pristine beaches of Santa Teresa, TicoTico guarantees an unexcelled hospitality experience."}
              </p>
            </div>

            {/* Feature Image Card */}
            <div className="relative rounded-[28px] overflow-hidden border border-[#C89B3C]/30 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85"
                alt="Costa Rica luxury private estate ocean view"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/95 via-[#06352A]/40 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-[#FAF8F3] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 backdrop-blur-md text-[10px] uppercase font-bold tracking-[0.2em] text-[#C89B3C]">
                  <Globe className="w-3 h-3 text-[#C89B3C]" />
                  <span>{isEs ? "DESTINOS VIP" : "PRIME DESTINATIONS"}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold">
                  {isEs ? "Conexión Directa con el Concierge" : "Direct Access to Concierge Hosts"}
                </h3>
                <p className="text-xs text-[#E8EFE9]/85 leading-relaxed font-light">
                  {isEs
                    ? "Coordinación completa de helicópteros, alquiler de yates, catas privadas de café y chefs Michelin en villa."
                    : "Complete management of helicopter charters, private yacht rentals, estate chefs, and exclusive nature expeditions."}
                </p>
              </div>
            </div>

            {/* Commitment Badges */}
            <div className="bg-[#FFFFFF] p-6 rounded-[24px] border border-[#C89B3C]/20 shadow-sm space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#06352A]/10 border border-[#C89B3C]/30 flex items-center justify-center text-[#06352A] shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-[#C89B3C]" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#06352A]">
                    {isEs ? "Confidencialidad Garantizada" : "Strict NDA Confidentiality"}
                  </h4>
                  <p className="text-xs text-[#5F6368] mt-1 font-light leading-relaxed">
                    {isEs
                      ? "Manejamos todas las solicitudes con máxima discreción para familias VIP y ejecutivos."
                      : "We process all inquiries under strict non-disclosure guidelines for high-net-worth guests."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTACT FORM CONTAINER (7 cols) */}
          <div className="lg:col-span-7 bg-[#FFFFFF] p-8 sm:p-12 rounded-[32px] border border-[#C89B3C]/30 shadow-[0_20px_60px_rgba(6,53,42,0.08)] relative">
            <div className="mb-8 border-b border-[#C89B3C]/15 pb-6">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C] mb-2">
                <MessageSquare className="w-4 h-4 text-[#C89B3C]" />
                <span>{isEs ? "FORMULARIO DE CONSULTA VIP" : "VIP INQUIRY FORM"}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#06352A]">
                {isEs ? "Envíenos su Mensaje" : "Send Us a Message"}
              </h2>
              <p className="text-xs text-[#5F6368] mt-1">
                {isEs
                  ? "Por favor complete los campos obligatorios (*) para que nuestro equipo le atienda adecuadamente."
                  : "Please complete the required fields (*) so our concierge team can assist you seamlessly."}
              </p>
            </div>

            {/* General Error Banner */}
            <AnimatePresence>
              {generalError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  role="alert"
                  className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  <span>{generalError}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success State */}
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
                role="region"
                aria-live="polite"
              >
                <div className="w-20 h-20 bg-[#06352A] rounded-full flex items-center justify-center mx-auto text-[#C89B3C] shadow-lg border-2 border-[#C89B3C]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
                    {isEs ? "SOLICITUD RECIBIDA CON ÉXITO" : "ENQUIRY SUCCESSFULLY RECEIVED"}
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-[#06352A]">
                    {isEs ? "¡Gracias por Contactarnos!" : "Thank You for Reaching Out"}
                  </h3>
                  <p className="text-xs text-[#5F6368] max-w-md mx-auto leading-relaxed">
                    {isEs
                      ? `Hemos recibido su consulta (${formData.inquiryType}). Un especialista de nuestro equipo Concierge se pondrá en contacto con usted en menos de 2 horas.`
                      : `Your inquiry regarding ${formData.inquiryType} has been dispatched. A senior concierge host will reach out to you within 2 hours.`}
                  </p>
                </div>

                {/* Inquiry Preview Details */}
                <div className="bg-[#FAF8F3] p-5 rounded-2xl border border-[#C89B3C]/20 max-w-md mx-auto text-left space-y-2 text-xs">
                  <div className="flex justify-between border-b border-[#C89B3C]/10 pb-2">
                    <span className="text-[#5F6368]">{isEs ? "Nombre:" : "Guest Name:"}</span>
                    <span className="font-bold text-[#06352A]">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#C89B3C]/10 pb-2">
                    <span className="text-[#5F6368]">{isEs ? "Correo:" : "Email:"}</span>
                    <span className="font-bold text-[#06352A]">{formData.email}</span>
                  </div>
                  {formData.phone && (
                    <div className="flex justify-between border-b border-[#C89B3C]/10 pb-2">
                      <span className="text-[#5F6368]">{isEs ? "Teléfono:" : "Phone:"}</span>
                      <span className="font-bold text-[#06352A]">{formData.phone}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#5F6368]">{isEs ? "Tipo:" : "Inquiry Type:"}</span>
                    <span className="font-semibold text-[#C89B3C]">{formData.inquiryType}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-md focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
                  >
                    {isEs ? "ENVIAR OTRA CONSULTA" : "SUBMIT ANOTHER ENQUIRY"}
                  </button>
                </div>
              </motion.div>
            ) : (
              /* FORM UI */
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-bold uppercase tracking-[0.16em] text-[#06352A] mb-2"
                  >
                    {isEs ? "Nombre Completo *" : "Full Name *"}
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={errors.fullName ? "true" : "false"}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    placeholder="e.g. Alexander Vance"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: "" });
                    }}
                    className={`w-full bg-[#FAF8F3] border rounded-xl p-3.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#C89B3C] focus:outline-none transition-colors ${
                      errors.fullName
                        ? "border-red-500 bg-red-50/40"
                        : "border-[#C89B3C]/30 focus:border-[#06352A]"
                    }`}
                  />
                  {errors.fullName && (
                    <span id="fullName-error" className="text-[11px] text-red-600 mt-1 block font-medium">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                {/* Email & Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-[0.16em] text-[#06352A] mb-2"
                    >
                      {isEs ? "Correo Electrónico *" : "Email Address *"}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      placeholder="alexander@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      className={`w-full bg-[#FAF8F3] border rounded-xl p-3.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#C89B3C] focus:outline-none transition-colors ${
                        errors.email
                          ? "border-red-500 bg-red-50/40"
                          : "border-[#C89B3C]/30 focus:border-[#06352A]"
                      }`}
                    />
                    {errors.email && (
                      <span id="email-error" className="text-[11px] text-red-600 mt-1 block font-medium">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-[0.16em] text-[#06352A] mb-2"
                    >
                      {isEs ? "Teléfono (Opcional)" : "Phone Number (Optional)"}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#FAF8F3] border border-[#C89B3C]/30 rounded-xl p-3.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#C89B3C] focus:outline-none focus:border-[#06352A] transition-colors"
                    />
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-xs font-bold uppercase tracking-[0.16em] text-[#06352A] mb-2"
                  >
                    {isEs ? "Tipo de Consulta / Asunto *" : "Inquiry Type / Subject *"}
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    required
                    aria-required="true"
                    aria-invalid={errors.inquiryType ? "true" : "false"}
                    aria-describedby={errors.inquiryType ? "inquiryType-error" : undefined}
                    value={formData.inquiryType}
                    onChange={(e) => {
                      setFormData({ ...formData, inquiryType: e.target.value });
                      if (errors.inquiryType) setErrors({ ...errors, inquiryType: "" });
                    }}
                    className={`w-full bg-[#FAF8F3] border rounded-xl p-3.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#C89B3C] focus:outline-none transition-colors ${
                      errors.inquiryType
                        ? "border-red-500 bg-red-50/40"
                        : "border-[#C89B3C]/30 focus:border-[#06352A]"
                    }`}
                  >
                    <option value="Property Inquiry">{isEs ? "Consulta sobre Propiedad" : "Property Inquiry"}</option>
                    <option value="Booking Assistance">{isEs ? "Asistencia de Reserva" : "Booking Assistance"}</option>
                    <option value="Concierge">{isEs ? "Servicios de Concierge VIP" : "Concierge Services"}</option>
                    <option value="Experiences">{isEs ? "Experiencias y Tours Privados" : "Experiences & Excursions"}</option>
                    <option value="General Inquiry">{isEs ? "Consulta General" : "General Inquiry"}</option>
                  </select>
                  {errors.inquiryType && (
                    <span id="inquiryType-error" className="text-[11px] text-red-600 mt-1 block font-medium">
                      {errors.inquiryType}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-[0.16em] text-[#06352A] mb-2"
                  >
                    {isEs ? "Mensaje *" : "Message *"}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    aria-required="true"
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder={
                      isEs
                        ? "Describa sus fechas de viaje preferidas, requisitos de villa, chef privado o traslados de aviación..."
                        : "Describe your travel dates, preferred estate features, private aviation transfers, chef provisioning, or specific itinerary requests..."
                    }
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    className={`w-full bg-[#FAF8F3] border rounded-xl p-3.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#C89B3C] focus:outline-none transition-colors ${
                      errors.message
                        ? "border-red-500 bg-red-50/40"
                        : "border-[#C89B3C]/30 focus:border-[#06352A]"
                    }`}
                  />
                  {errors.message && (
                    <span id="message-error" className="text-[11px] text-red-600 mt-1 block font-medium">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.24em] py-4 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group disabled:opacity-75 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 text-[#C89B3C] animate-spin" />
                      <span>{isEs ? "ENVIANDO CONSULTA..." : "TRANSMITTING ENQUIRY..."}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#C89B3C] group-hover:translate-x-1 transition-transform" />
                      <span>{isEs ? "ENVIAR CONSULTA AL CONCIERGE" : "SEND ENQUIRY TO CONCIERGE"}</span>
                    </>
                  )}
                </button>

                {/* Privacy disclaimer */}
                <p className="text-[11px] text-[#5F6368] text-center font-light leading-relaxed pt-2">
                  {isEs
                    ? "Sus datos personales están resguardados bajo nuestro estricto protocolo de confidencialidad y privacidad."
                    : "Your personal information is protected under strict TicoTico client non-disclosure protocols."}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. SENSE OF PLACE: COSTA RICA LOCATIONS HIGHLIGHT */}
      <section className="bg-[#06352A] text-[#FAF8F3] py-20 border-t border-[#C89B3C]/20 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0B4D3B]/40 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#0B4D3B]/60 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
              <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span>{isEs ? "REGIONES DESTACADAS DE COSTA RICA" : "ICONIC COSTA RICA REGIONS"}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF8F3]">
              {isEs ? "Donde Encuentra Nuestro Concierge" : "Where Your Sanctuary Awaits"}
            </h2>
            <p className="text-sm sm:text-base text-[#E8EFE9]/80 font-light leading-relaxed">
              {isEs
                ? "Nuestras fincas privadas se ubican en los enclaves más exclusivos del país."
                : "Our handpicked private sanctuaries are situated across Costa Rica's most coveted coastal and rainforest havens."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Peninsula Papagayo",
                desc: isEs ? "Acantilados marinos & marina VIP" : "Pacific clifftops & superyacht marina",
                img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
                badge: isEs ? "Sede Central" : "Concierge HQ",
              },
              {
                title: "Manuel Antonio",
                desc: isEs ? "Reserva de selva & vistas de océano" : "Lush biodiversity & Pacific panoramas",
                img: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80",
                badge: isEs ? "Selva Privada" : "Rainforest Reserve",
              },
              {
                title: "Arenal Volcano",
                desc: isEs ? "Aguas termales & refugio de montaña" : "Thermal springs & cloud forest privacy",
                img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
                badge: isEs ? "Aguas Termales" : "Thermal Springs",
              },
              {
                title: "Santa Teresa",
                desc: isEs ? "Playas de surf & villas exclusivas" : "Secluded surf shores & architectural estates",
                img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
                badge: isEs ? "Finca de Playa" : "Beachfront Estates",
              },
            ].map((region, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl overflow-hidden border border-[#C89B3C]/30 h-72 group shadow-xl"
              >
                <img
                  src={region.img}
                  alt={region.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06352A] via-[#06352A]/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] bg-[#06352A]/80 border border-[#C89B3C]/40 text-[#C89B3C] px-2.5 py-1 rounded-full backdrop-blur-md">
                    {region.badge}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-[#FAF8F3]">
                  <h3 className="font-serif text-xl font-bold">{region.title}</h3>
                  <p className="text-xs text-[#E8EFE9]/75 mt-1 font-light">{region.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-[#FFFFFF] border border-[#C89B3C]/30 rounded-[32px] p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#06352A] border border-[#C89B3C]/40 flex items-center justify-center text-[#C89B3C] mx-auto shadow-md">
            <Sparkles className="w-7 h-7" />
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
              {isEs ? "ATENCIÓN INMEDIATA Y RESERVAS DIRECTAS" : "IMMEDIATE ASSISTANCE & DIRECT RESERVATIONS"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#06352A]">
              {isEs ? "¿Listo para Coordinar su Estancia Privada?" : "Ready to Experience Private Perfection?"}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F6368] font-light leading-relaxed">
              {isEs
                ? "Nuestros anfitriones y especialistas concierge están disponibles 24/7 para responder a sus preguntas y garantizar su reserva directa sin intermediarios."
                : "Our dedicated concierge hosts are standing by 24/7 to design your itinerary and lock in direct booking privileges."}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+18005558426"
              className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-lg inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
            >
              <Phone className="w-4 h-4 text-[#C89B3C]" />
              <span>{isEs ? "LLAMAR AL CONCIERGE VIP" : "CALL VIP CONCIERGE"}</span>
            </a>

            <a
              href="https://wa.me/18005558426?text=Hello%20TicoTico%20Concierge,%0A%0AI%20am%20interested%20in%20reserving%20a%20private%20estate%20in%20Costa%20Rica.%20Please%20assist%20me."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FAF8F3] hover:bg-[#F3EFE6] border border-[#C89B3C]/50 text-[#06352A] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-sm inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
            >
              <MessageSquare className="w-4 h-4 text-[#C89B3C]" />
              <span>{isEs ? "WHATSAPP DIRECTO" : "DIRECT WHATSAPP"}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
