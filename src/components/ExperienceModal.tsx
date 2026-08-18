"use client";

import { useState } from "react";
import { X, Calendar, Clock, Users, User, Mail, Phone, Sparkles, CheckCircle2, MessageSquare } from "lucide-react";
import { Experience } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";

interface ExperienceModalProps {
  experience: Experience;
  onClose: () => void;
}

export default function ExperienceModal({ experience, onClose }: ExperienceModalProps) {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00 AM");
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const title = isEs && experience.titleEs ? experience.titleEs : experience.title;
  const location = isEs && experience.locationEs ? experience.locationEs : experience.location;
  const priceUnit = isEs && experience.priceUnitEs ? experience.priceUnitEs : experience.priceUnit;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#041D17]/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#FFFFFF] rounded-[28px] border border-[#C89B3C]/30 shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="relative bg-[#06352A] p-6 sm:p-8 text-[#FAF8F3] overflow-hidden">
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#C89B3C]/15 rounded-full blur-2xl" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-[#FAF8F3] hover:bg-white/20 transition-all z-10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[10px] uppercase tracking-[0.24em] font-semibold text-[#C89B3C]">
              <Sparkles className="w-3 h-3 text-[#C89B3C]" />
              {isEs ? "RESERVA DE EXPERIENCIA VIP" : "VIP EXPERIENCE RESERVATION"}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">{title}</h2>
            <p className="text-xs text-[#E8EFE9] font-light flex items-center gap-2">
              <span>{location}</span>
              <span>•</span>
              <span className="text-[#C89B3C] font-semibold">
                ${(experience.startingPrice ?? experience.pricePerPerson ?? 0).toLocaleString()} {priceUnit}
              </span>
            </p>
          </div>
        </div>

        {/* Form Body or Confirmation */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#06352A] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#C89B3C]" />
                    {isEs ? "Fecha Preferida" : "Preferred Date"}
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-sm text-[#06352A] focus:outline-none focus:border-[#06352A] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#06352A] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#C89B3C]" />
                    {isEs ? "Horario" : "Preferred Time"}
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-sm text-[#06352A] focus:outline-none focus:border-[#06352A] transition-all"
                  >
                    <option value="07:00 AM">07:00 AM — Morning Charter</option>
                    <option value="09:00 AM">09:00 AM — Standard Morning</option>
                    <option value="01:30 PM">01:30 PM — Afternoon Excursion</option>
                    <option value="04:00 PM">04:00 PM — Golden Hour Sunset</option>
                    <option value="07:00 PM">07:00 PM — Private Chef Dinner</option>
                  </select>
                </div>
              </div>

              {/* Guests Count */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#06352A] flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#C89B3C]" />
                  {isEs ? "Número de Huéspedes" : "Number of Guests"} ({experience.groupSize})
                </label>
                <div className="flex items-center gap-4 bg-[#FAF8F3] p-2 rounded-xl border border-[#C89B3C]/30">
                  <button
                    type="button"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="w-10 h-10 rounded-lg bg-white border border-[#C89B3C]/30 text-[#06352A] font-bold text-lg hover:bg-[#06352A] hover:text-white transition-all"
                  >
                    -
                  </button>
                  <span className="font-serif text-lg font-bold text-[#06352A] flex-1 text-center">
                    {guests} {isEs ? (guests === 1 ? "Huésped" : "Huéspedes") : (guests === 1 ? "Guest" : "Guests")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests(guests + 1)}
                    className="w-10 h-10 rounded-lg bg-white border border-[#C89B3C]/30 text-[#06352A] font-bold text-lg hover:bg-[#06352A] hover:text-white transition-all"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#06352A] flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#C89B3C]" />
                    {isEs ? "Nombre Completo" : "Full Name"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lord Alexander Wright"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-sm text-[#06352A] focus:outline-none focus:border-[#06352A] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#06352A] flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-[#C89B3C]" />
                    {isEs ? "Correo Electrónico" : "Email Address"}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alexander@luxury-escapes.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-sm text-[#06352A] focus:outline-none focus:border-[#06352A] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#06352A] flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#C89B3C]" />
                  {isEs ? "Teléfono / WhatsApp" : "Phone / WhatsApp"}
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 234-5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-sm text-[#06352A] focus:outline-none focus:border-[#06352A] transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#06352A] flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#C89B3C]" />
                  {isEs ? "Peticiones Especiales o Preferencias Dietéticas" : "Special Requests or Dietary Preferences"}
                </label>
                <textarea
                  rows={3}
                  placeholder={
                    isEs
                      ? "p. ej. Alergias, champagne específico, traslado en helipuerto..."
                      : "e.g. Vintage champagne preferences, dietary restrictions, helipad pick-up..."
                  }
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] text-sm text-[#06352A] focus:outline-none focus:border-[#06352A] transition-all"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.24em] py-4 rounded-full transition-all shadow-xl hover:scale-[1.01] flex items-center justify-center gap-2"
              >
                <span>{isEs ? "CONFIRMAR RESERVA CON CONCIERGE" : "CONFIRM RESERVATION WITH CONCIERGE"}</span>
              </button>
            </form>
          ) : (
            /* Confirmation View */
            <div className="text-center space-y-6 py-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[#06352A]/10 border-2 border-[#C89B3C] text-[#06352A] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#C89B3C]" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#C89B3C] font-semibold">
                  {isEs ? "SOLICITUD DE RESERVA RECIBIDA" : "RESERVATION REQUEST RECEIVED"}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#06352A]">
                  {isEs ? "¡Gracias," : "Thank you,"} {guestName || "Guest"}!
                </h3>
                <p className="text-sm text-[#5F6368] max-w-md mx-auto leading-relaxed">
                  {isEs
                    ? "Su solicitud de reserva para esta experiencia ha sido registrada. Nuestro equipo de Concierge VIP se pondrá en contacto en menos de 15 minutos."
                    : "Your reservation request for this luxury experience is registered. Our VIP Concierge Desk will confirm your slot within 15 minutes."}
                </p>
              </div>

              {/* Reservation Details Summary Box */}
              <div className="bg-[#FAF8F3] p-6 rounded-2xl border border-[#C89B3C]/30 text-left text-xs space-y-2 text-[#06352A]">
                <div className="flex justify-between">
                  <span className="font-semibold">{isEs ? "Experiencia:" : "Experience:"}</span>
                  <span>{title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{isEs ? "Fecha y Hora:" : "Date & Time:"}</span>
                  <span>
                    {date || "Selected Date"} at {time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{isEs ? "Huéspedes:" : "Guests:"}</span>
                  <span>{guests}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">{isEs ? "Ubicación:" : "Location:"}</span>
                  <span>{location}</span>
                </div>
              </div>

              {/* Direct Concierge Contact Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="https://wa.me/50688888888"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white font-bold text-xs uppercase tracking-[0.2em] px-6 py-3 rounded-full hover:bg-[#1EBE5A] transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{isEs ? "CONCIERGE POR WHATSAPP" : "WHATSAPP VIP CONCIERGE"}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-[#06352A] text-[#06352A] font-bold text-xs uppercase tracking-[0.2em] px-6 py-3 rounded-full hover:bg-[#06352A] hover:text-white transition-all"
                >
                  {isEs ? "CERRAR VENTANA" : "CLOSE WINDOW"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
