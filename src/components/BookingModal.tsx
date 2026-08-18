"use client";

import { useState } from "react";
import { Property } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Users,
  CreditCard,
  Building2,
  Headphones,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Copy,
  Check,
  MessageCircle,
  Mail,
  Smartphone,
  Info,
  Clock,
  Award,
  QrCode,
  Upload,
  FileCheck,
  ChevronRight
} from "lucide-react";

interface BookingModalProps {
  property: Property | null;
  onClose: () => void;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export type PaymentMethodType = "online" | "upi" | "bank";
export type ReservationStatusType = "PAYMENT PENDING" | "PAYMENT RECEIVED" | "RESERVATION CONFIRMED";

export default function BookingModal({
  property,
  onClose,
  initialCheckIn = "2026-11-10",
  initialCheckOut = "2026-11-15",
  initialGuests = 2,
}: BookingModalProps) {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  // Navigation Steps: 1: Details & Dates, 2: Payment Selection & Execution, 3: Confirmation
  const [step, setStep] = useState<number>(1);
  const [checkIn, setCheckIn] = useState<string>(initialCheckIn);
  const [checkOut, setCheckOut] = useState<string>(initialCheckOut);
  const [guests, setGuests] = useState<number>(initialGuests);

  // Guest Details
  const [guestName, setGuestName] = useState<string>("Sebastian Vance");
  const [email, setEmail] = useState<string>("sebastian.vance@luxurytravel.com");
  const [phone, setPhone] = useState<string>("+1 (800) 555-8426");
  const [specialRequests, setSpecialRequests] = useState<string>(
    "Complimentary airport helicopter transfer coordination and organic chef dietary preferences."
  );

  // Selected Payment Method
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("online");

  // Payment Form States
  // Online Card State
  const [cardNumber, setCardNumber] = useState<string>("4532 •••• •••• 8912");
  const [cardExpiry, setCardExpiry] = useState<string>("08/29");
  const [cardCvv, setCardCvv] = useState<string>("892");

  // UPI / Receipt Upload State
  const [paymentRefId, setPaymentRefId] = useState<string>("");
  const [receiptFileName, setReceiptFileName] = useState<string>("");
  const [isReceiptUploaded, setIsReceiptUploaded] = useState<boolean>(false);

  // Status & Confirmation State
  const [reservationStatus, setReservationStatus] = useState<ReservationStatusType>("PAYMENT PENDING");
  const [reservationId, setReservationId] = useState<string>("");
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);
  const [copiedDetails, setCopiedDetails] = useState<boolean>(false);

  if (!property) return null;

  // Calculate nights
  const calculateNights = () => {
    try {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      const diffTime = Math.abs(d2.getTime() - d1.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 ? diffDays : 5;
    } catch {
      return 5;
    }
  };

  const nights = calculateNights();
  const subtotal = property.pricePerNight * nights;
  const conciergeFee = Math.round(subtotal * 0.05); // 5% luxury concierge fee
  const tax = Math.round(subtotal * 0.13); // 13% Costa Rica tax
  const total = subtotal + tax + conciergeFee;

  // CONFIGURABLE VALUES (Overridable via environment variables)
  const upiConfig = {
    upiId: process.env.NEXT_PUBLIC_UPI_ID || "ticotico@luxurybank",
    qrImage: process.env.NEXT_PUBLIC_UPI_QR_IMAGE || "", // If empty, placeholder will be shown
  };

  const bankConfig = {
    bankName: process.env.NEXT_PUBLIC_BANK_NAME || "BANK_NAME",
    accountName: process.env.NEXT_PUBLIC_ACCOUNT_NAME || "ACCOUNT_NAME",
    accountNumber: process.env.NEXT_PUBLIC_ACCOUNT_NUMBER || "ACCOUNT_NUMBER",
    ifscCode: process.env.NEXT_PUBLIC_IFSC_CODE || "IFSC_CODE",
    iban: process.env.NEXT_PUBLIC_IBAN || "IBAN",
    swiftCode: process.env.NEXT_PUBLIC_SWIFT_CODE || "SWIFT_CODE",
    branch: process.env.NEXT_PUBLIC_BANK_BRANCH || "BANK_BRANCH",
  };

  const conciergePhone = process.env.NEXT_PUBLIC_CONCIERGE_PHONE || "+18005558426";
  const conciergeEmail = process.env.NEXT_PUBLIC_CONCIERGE_EMAIL || "concierge@ticoticocostarica.com";

  // Exact Pre-filled Concierge Message
  const whatsappMessage = `Hello TicoTico Concierge,\n\nI have a reservation request.\n\nReservation ID: ${reservationId || "PENDING"}\nProperty: ${property.title}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\n\nPlease assist me with my reservation.`;

  // Copy UPI ID
  const copyUpiId = () => {
    navigator.clipboard.writeText(upiConfig.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  // Copy Details
  const copyDetails = () => {
    navigator.clipboard.writeText(whatsappMessage);
    setCopiedDetails(true);
    setTimeout(() => setCopiedDetails(false), 2500);
  };

  // Confirm / Complete Reservation Handler
  const handleCompleteReservation = () => {
    const generatedId = `TICO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setReservationId(generatedId);

    if (paymentMethod === "online") {
      // Structure code ready for gateway confirmation callback
      setReservationStatus("RESERVATION CONFIRMED");
    } else if (isReceiptUploaded || paymentRefId.trim().length > 0) {
      setReservationStatus("PAYMENT RECEIVED");
    } else {
      setReservationStatus("PAYMENT PENDING");
    }

    setStep(3); // Navigate to Confirmation Screen
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFileName(e.target.files[0].name);
      setIsReceiptUploaded(true);
    }
  };

  // WhatsApp / Email / SMS URLs
  const whatsappUrl = `https://wa.me/${conciergePhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;
  const mailtoUrl = `mailto:${conciergeEmail}?subject=${encodeURIComponent(`Reservation Request: ${reservationId || "PENDING"}`)}&body=${encodeURIComponent(whatsappMessage)}`;
  const smsUrl = `sms:${conciergePhone}?body=${encodeURIComponent(whatsappMessage)}`;

  // Status Badge Colors
  const getStatusStyle = (status: ReservationStatusType) => {
    switch (status) {
      case "RESERVATION CONFIRMED":
        return "bg-emerald-900/90 text-emerald-300 border-emerald-500/50";
      case "PAYMENT RECEIVED":
        return "bg-[#073B32] text-[#C9A45C] border-[#C9A45C]/50";
      case "PAYMENT PENDING":
      default:
        return "bg-amber-900/90 text-amber-300 border-amber-500/50";
    }
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#073B32] text-[#F7F3EA] max-w-3xl w-full rounded-[28px] border border-[#C9A45C]/40 shadow-2xl overflow-hidden relative my-8"
        >
          {/* Top Bar Header */}
          <div className="bg-[#052923] p-6 border-b border-[#C9A45C]/25 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#C9A45C]/40 bg-[#073B32] flex items-center justify-center text-[#C9A45C]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#C9A45C] font-semibold block">
                  {isEs ? "RESERVA EXCLUSIVA TICOTICO" : "TICOTICO PRIVATE RESERVATION"}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#FAF8F3]">
                  {property.title}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-[#073B32] text-[#FAF8F3] flex items-center justify-center hover:bg-[#C9A45C] hover:text-[#052923] transition-colors border border-[#C9A45C]/30"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 md:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* STEP 1: RESERVATION & GUEST DETAILS */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Property Card Summary */}
                <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#052923]/70 border border-[#C9A45C]/25 p-4 rounded-2xl">
                  <img
                    src={property.heroImage}
                    alt={property.title}
                    className="w-full sm:w-28 h-20 object-cover rounded-xl border border-[#C9A45C]/20 shrink-0"
                  />
                  <div className="space-y-1 text-center sm:text-left flex-1">
                    <span className="text-xs text-[#C9A45C] font-semibold tracking-wider">
                      {property.location}
                    </span>
                    <h4 className="font-serif text-lg font-bold text-white">
                      {property.title}
                    </h4>
                    <p className="text-xs text-[#E8EFE9]/70">
                      ${property.pricePerNight.toLocaleString()} / {isEs ? "noche" : "night"} • {property.bedrooms} {isEs ? "habitaciones" : "bedrooms"} • {property.maxGuests} {isEs ? "huéspedes max" : "guests max"}
                    </p>
                  </div>
                </div>

                {/* Form Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{isEs ? "LLEGADA" : "CHECK-IN"}</span>
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-[#052923] border border-[#C9A45C]/35 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{isEs ? "SALIDA" : "CHECK-OUT"}</span>
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-[#052923] border border-[#C9A45C]/35 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>{isEs ? "HUÉSPEDES" : "GUESTS"}</span>
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-[#052923] border border-[#C9A45C]/35 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                    >
                      {[...Array(property.maxGuests)].map((_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1} {i === 0 ? (isEs ? "Huésped" : "Guest") : (isEs ? "Huéspedes" : "Guests")}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guest Contact Inputs */}
                <div className="space-y-4 pt-2 border-t border-[#C9A45C]/20">
                  <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
                    {isEs ? "DETALLES DEL HUÉSPED PRINCIPAL" : "PRIMARY GUEST DETAILS"}
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] text-[#E8EFE9]/80 font-medium">
                        {isEs ? "Nombre Completo" : "Full Name"}
                      </label>
                      <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full bg-[#052923] border border-[#C9A45C]/35 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-[#E8EFE9]/80 font-medium">
                        {isEs ? "Correo Electrónico" : "Email Address"}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#052923] border border-[#C9A45C]/35 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] text-[#E8EFE9]/80 font-medium">
                        {isEs ? "Teléfono / WhatsApp" : "Phone / WhatsApp"}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#052923] border border-[#C9A45C]/35 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-[#E8EFE9]/80 font-medium">
                      {isEs ? "Solicitudes Especiales / Preferencias Dietéticas" : "Special Requests & Dietary Preferences"}
                    </label>
                    <textarea
                      rows={2}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full bg-[#052923] border border-[#C9A45C]/35 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="bg-gradient-to-r from-[#C9A45C] to-[#B0873E] hover:from-[#E5C875] hover:to-[#C9A45C] text-[#052923] font-bold text-xs uppercase tracking-[0.2em] px-8 py-3.5 rounded-full transition-all shadow-lg shadow-[#C9A45C]/20 flex items-center gap-2"
                  >
                    <span>{isEs ? "CONTINUAR A PAGO" : "SELECT PAYMENT METHOD"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: SUMMARY & 3 PAYMENT OPTIONS */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Cost Breakdown Summary */}
                <div className="bg-[#052923]/90 border border-[#C9A45C]/30 p-6 rounded-2xl space-y-3">
                  <h4 className="font-serif text-lg font-bold text-[#FAF8F3] border-b border-[#C9A45C]/20 pb-2.5 flex justify-between items-center">
                    <span>{isEs ? "Resumen del Costo" : "Reservation Pricing Breakdown"}</span>
                    <span className="text-xs text-[#C9A45C] font-sans font-normal">
                      {nights} {isEs ? "Noches" : "Nights"}
                    </span>
                  </h4>

                  <div className="space-y-2 text-xs text-[#E8EFE9]/90">
                    <div className="flex justify-between">
                      <span>${property.pricePerNight.toLocaleString()} × {nights} {isEs ? "noches" : "nights"}</span>
                      <span>${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{isEs ? "Servicio Concierge VIP & Chef" : "VIP Concierge & Chef Service Fee"}</span>
                      <span>${conciergeFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{isEs ? "Impuesto de Ventas de Costa Rica (13%)" : "Costa Rica Hospitality Tax (13%)"}</span>
                      <span>${tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#C9A45C]/25 pt-2.5 text-sm font-bold text-white">
                      <span>{isEs ? "MONTO TOTAL" : "TOTAL AMOUNT"}</span>
                      <span className="text-[#C9A45C] text-lg">${total.toLocaleString()} USD</span>
                    </div>
                  </div>
                </div>

                {/* 3 PAYMENT METHOD SELECTION TABS */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
                    SELECT PAYMENT METHOD
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Option A: Online Payment */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("online")}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                        paymentMethod === "online"
                          ? "bg-[#073B32] border-[#C9A45C] shadow-lg shadow-[#C9A45C]/10 ring-1 ring-[#C9A45C]"
                          : "bg-[#052923]/60 border-[#C9A45C]/20 hover:border-[#C9A45C]/50"
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-[#C9A45C] mb-2" />
                      <div>
                        <h6 className="font-bold text-xs text-white">A. ONLINE PAYMENT</h6>
                        <p className="text-[10px] text-[#E8EFE9]/60 mt-1">Credit / Debit Card Checkout</p>
                      </div>
                    </button>

                    {/* Option B: UPI / QR Payment */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("upi")}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                        paymentMethod === "upi"
                          ? "bg-[#073B32] border-[#C9A45C] shadow-lg shadow-[#C9A45C]/10 ring-1 ring-[#C9A45C]"
                          : "bg-[#052923]/60 border-[#C9A45C]/20 hover:border-[#C9A45C]/50"
                      }`}
                    >
                      <QrCode className="w-5 h-5 text-[#C9A45C] mb-2" />
                      <div>
                        <h6 className="font-bold text-xs text-white">B. UPI / QR PAYMENT</h6>
                        <p className="text-[10px] text-[#E8EFE9]/60 mt-1">Scan QR Code & Upload Receipt</p>
                      </div>
                    </button>

                    {/* Option C: Bank Transfer */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("bank")}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                        paymentMethod === "bank"
                          ? "bg-[#073B32] border-[#C9A45C] shadow-lg shadow-[#C9A45C]/10 ring-1 ring-[#C9A45C]"
                          : "bg-[#052923]/60 border-[#C9A45C]/20 hover:border-[#C9A45C]/50"
                      }`}
                    >
                      <Building2 className="w-5 h-5 text-[#C9A45C] mb-2" />
                      <div>
                        <h6 className="font-bold text-xs text-white">C. BANK TRANSFER</h6>
                        <p className="text-[10px] text-[#E8EFE9]/60 mt-1">Wire Transfer & Upload Receipt</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* PAYMENT METHOD DETAILS PANELS */}

                {/* A. ONLINE PAYMENT PANEL */}
                {paymentMethod === "online" && (
                  <div className="bg-[#052923]/95 border border-[#C9A45C]/35 p-5 rounded-2xl space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between border-b border-[#C9A45C]/20 pb-3">
                      <div className="flex items-center gap-2 text-[#C9A45C] font-bold uppercase tracking-wider text-xs">
                        <CreditCard className="w-4 h-4" />
                        <span>SECURE CARD CHECKOUT</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold">
                        <Lock className="w-3 h-3" />
                        <span>256-BIT ENCRYPTION</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="md:col-span-3 space-y-1">
                        <label className="text-[10px] text-[#E8EFE9]/70 font-semibold uppercase">Cardholder Name</label>
                        <input
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full bg-[#073B32] border border-[#C9A45C]/30 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                        />
                      </div>

                      <div className="md:col-span-2 space-y-1">
                        <label className="text-[10px] text-[#E8EFE9]/70 font-semibold uppercase">Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-[#073B32] border border-[#C9A45C]/30 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#C9A45C] font-mono"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-[#E8EFE9]/70 font-semibold uppercase">Expiry / CVV</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="w-1/2 bg-[#073B32] border border-[#C9A45C]/30 rounded-xl p-3 text-xs text-white text-center focus:outline-none focus:border-[#C9A45C]"
                          />
                          <input
                            type="password"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="CVV"
                            className="w-1/2 bg-[#073B32] border border-[#C9A45C]/30 rounded-xl p-3 text-xs text-white text-center focus:outline-none focus:border-[#C9A45C]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#073B32] p-3 rounded-xl border border-[#C9A45C]/20 text-[11px] text-[#E8EFE9]/80 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                      <span>
                        Online payment architecture is ready to connect with your payment gateway (e.g. Stripe, PayPal). Click confirm below to register your reservation.
                      </span>
                    </div>
                  </div>
                )}

                {/* B. UPI / QR PAYMENT PANEL */}
                {paymentMethod === "upi" && (
                  <div className="bg-[#052923]/95 border border-[#C9A45C]/35 p-5 rounded-2xl space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-center gap-2 text-[#C9A45C] font-bold uppercase tracking-wider text-xs border-b border-[#C9A45C]/20 pb-3">
                      <QrCode className="w-4 h-4" />
                      <span>SCAN & PAY VIA UPI</span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-6">
                      {/* QR Display Area */}
                      <div className="w-44 h-44 bg-white p-3 rounded-2xl border-2 border-[#C9A45C] flex flex-col items-center justify-center shrink-0 shadow-lg relative">
                        {upiConfig.qrImage ? (
                          <img
                            src={upiConfig.qrImage}
                            alt="UPI Payment QR Code"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <div className="text-center space-y-2 p-2">
                            <QrCode className="w-12 h-12 text-[#073B32] mx-auto opacity-70" />
                            <span className="text-[10px] font-bold text-[#073B32] block leading-tight uppercase tracking-wider">
                              UPI QR CODE WILL APPEAR HERE
                            </span>
                            <span className="text-[8px] text-[#5F6368] block">
                              Configure NEXT_PUBLIC_UPI_QR_IMAGE
                            </span>
                          </div>
                        )}
                      </div>

                      {/* UPI ID & Details */}
                      <div className="space-y-3 flex-1 text-xs">
                        <div>
                          <span className="text-[10px] uppercase text-[#E8EFE9]/60 font-semibold block mb-1">
                            CONFIGURED UPI ID
                          </span>
                          <div className="flex items-center gap-2">
                            <div className="bg-[#073B32] border border-[#C9A45C]/40 px-4 py-2.5 rounded-xl font-mono text-white text-sm font-bold flex-1">
                              {upiConfig.upiId}
                            </div>
                            <button
                              type="button"
                              onClick={copyUpiId}
                              className="bg-[#C9A45C] hover:bg-[#E5C875] text-[#052923] font-bold text-xs uppercase px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0"
                            >
                              {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                              <span>{copiedUpi ? "COPIED" : "COPY UPI ID"}</span>
                            </button>
                          </div>
                        </div>

                        <p className="text-[11px] text-[#E8EFE9]/80 font-light">
                          Scan the QR code or transfer to the UPI ID above using any supported UPI payment app. After completing transfer, please upload your receipt below.
                        </p>
                      </div>
                    </div>

                    {/* UPLOAD RECEIPT AREA */}
                    <div className="border-t border-[#C9A45C]/20 pt-4 space-y-3">
                      <h6 className="text-[11px] font-bold uppercase tracking-wider text-[#C9A45C]">
                        UPLOAD PAYMENT RECEIPT
                      </h6>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <label className="text-[10px] text-[#E8EFE9]/70 font-medium">Payment Reference ID / UTR</label>
                          <input
                            type="text"
                            value={paymentRefId}
                            onChange={(e) => setPaymentRefId(e.target.value)}
                            placeholder="e.g. UTR1984729012"
                            className="w-full bg-[#073B32] border border-[#C9A45C]/35 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] text-[#E8EFE9]/70 font-medium">Upload Receipt Screenshot</label>
                          <label className="w-full bg-[#073B32] border border-dashed border-[#C9A45C]/50 rounded-xl p-2.5 text-xs text-center cursor-pointer hover:border-[#C9A45C] transition-colors flex items-center justify-center gap-2">
                            <Upload className="w-4 h-4 text-[#C9A45C]" />
                            <span className="truncate text-white font-medium">
                              {receiptFileName || "Choose File..."}
                            </span>
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* C. BANK TRANSFER PANEL */}
                {paymentMethod === "bank" && (
                  <div className="bg-[#052923]/95 border border-[#C9A45C]/35 p-5 rounded-2xl space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-center gap-2 text-[#C9A45C] font-bold uppercase tracking-wider text-xs border-b border-[#C9A45C]/20 pb-3">
                      <Building2 className="w-4 h-4" />
                      <span>CONFIGURABLE BANK TRANSFER DETAILS</span>
                    </div>

                    {/* Bank Details Table */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs font-mono">
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/20">
                        <span className="text-[9px] font-sans text-[#E8EFE9]/50 block font-bold">BANK NAME</span>
                        <span className="text-white font-semibold text-xs">{bankConfig.bankName}</span>
                      </div>
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/20">
                        <span className="text-[9px] font-sans text-[#E8EFE9]/50 block font-bold">ACCOUNT HOLDER NAME</span>
                        <span className="text-white font-semibold text-xs">{bankConfig.accountName}</span>
                      </div>
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/20">
                        <span className="text-[9px] font-sans text-[#E8EFE9]/50 block font-bold">ACCOUNT NUMBER</span>
                        <span className="text-white font-semibold text-xs">{bankConfig.accountNumber}</span>
                      </div>
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/20">
                        <span className="text-[9px] font-sans text-[#E8EFE9]/50 block font-bold">IFSC CODE</span>
                        <span className="text-white font-semibold text-xs">{bankConfig.ifscCode}</span>
                      </div>
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/20">
                        <span className="text-[9px] font-sans text-[#E8EFE9]/50 block font-bold">IBAN</span>
                        <span className="text-white font-semibold text-xs">{bankConfig.iban}</span>
                      </div>
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/20">
                        <span className="text-[9px] font-sans text-[#E8EFE9]/50 block font-bold">SWIFT / BIC</span>
                        <span className="text-white font-semibold text-xs">{bankConfig.swiftCode}</span>
                      </div>
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/20 sm:col-span-2">
                        <span className="text-[9px] font-sans text-[#E8EFE9]/50 block font-bold">BANK BRANCH</span>
                        <span className="text-white font-semibold text-xs">{bankConfig.branch}</span>
                      </div>
                      <div className="bg-[#073B32] p-2.5 rounded-xl border border-[#C9A45C]/35">
                        <span className="text-[9px] font-sans text-[#C9A45C] block font-bold">PAYMENT REFERENCE</span>
                        <span className="text-[#C9A45C] font-bold text-xs">{reservationId || "RESERVATION ID"}</span>
                      </div>
                    </div>

                    <div className="bg-[#073B32] p-3 rounded-xl border border-[#C9A45C]/20 text-[11px] text-[#C9A45C] font-medium flex items-center gap-2">
                      <Info className="w-4 h-4 shrink-0" />
                      <span>Please use your Reservation ID as the payment reference when initiating transfer.</span>
                    </div>

                    {/* UPLOAD BANK RECEIPT */}
                    <div className="border-t border-[#C9A45C]/20 pt-3 space-y-3">
                      <h6 className="text-[11px] font-bold uppercase tracking-wider text-[#C9A45C]">
                        UPLOAD PAYMENT RECEIPT
                      </h6>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <label className="text-[10px] text-[#E8EFE9]/70 font-medium">Bank Reference / Wire ID</label>
                          <input
                            type="text"
                            value={paymentRefId}
                            onChange={(e) => setPaymentRefId(e.target.value)}
                            placeholder="e.g. WIRE-894102948"
                            className="w-full bg-[#073B32] border border-[#C9A45C]/35 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#C9A45C]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] text-[#E8EFE9]/70 font-medium">Upload Transfer Receipt</label>
                          <label className="w-full bg-[#073B32] border border-dashed border-[#C9A45C]/50 rounded-xl p-2.5 text-xs text-center cursor-pointer hover:border-[#C9A45C] transition-colors flex items-center justify-center gap-2">
                            <Upload className="w-4 h-4 text-[#C9A45C]" />
                            <span className="truncate text-white font-medium">
                              {receiptFileName || "Choose File..."}
                            </span>
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t border-[#C9A45C]/20">
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs uppercase tracking-wider text-[#E8EFE9]/70 hover:text-[#C9A45C] transition-colors"
                  >
                    ← {isEs ? "VOLVER A DATOS" : "BACK TO DETAILS"}
                  </button>

                  <button
                    onClick={handleCompleteReservation}
                    className="bg-gradient-to-r from-[#C9A45C] to-[#B0873E] hover:from-[#E5C875] hover:to-[#C9A45C] text-[#052923] font-bold text-xs uppercase tracking-[0.2em] px-8 py-3.5 rounded-full transition-all shadow-lg shadow-[#C9A45C]/20 flex items-center gap-2"
                  >
                    <span>
                      {paymentMethod === "bank"
                        ? "I HAVE COMPLETED THE BANK TRANSFER"
                        : "CONFIRM RESERVATION"}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: CONFIRMATION SCREEN */}
            {step === 3 && (
              <div className="space-y-6 text-center animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#052923] border-2 border-[#C9A45C] flex items-center justify-center text-[#C9A45C] mx-auto shadow-xl shadow-[#C9A45C]/20">
                  <CheckCircle2 className="w-8 h-8 text-[#C9A45C]" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#C9A45C]">
                    RESERVATION REQUEST REGISTERED
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-white">
                    YOUR PRIVATE ESCAPE IS RESERVED
                  </h3>
                  <p className="text-xs text-[#E8EFE9]/80 max-w-md mx-auto font-light">
                    Your estate reservation has been created. Connect with your TicoTico concierge host below to confirm details.
                  </p>
                </div>

                {/* Reservation Summary Card */}
                <div className="bg-[#052923]/95 border border-[#C9A45C]/35 p-6 rounded-2xl text-left space-y-4 max-w-xl mx-auto shadow-xl">
                  <div className="flex justify-between items-center border-b border-[#C9A45C]/20 pb-3">
                    <div>
                      <span className="text-[10px] text-[#E8EFE9]/60 block font-bold">RESERVATION ID</span>
                      <span className="font-mono text-base font-bold text-[#C9A45C]">{reservationId}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-[#E8EFE9]/60 font-semibold">PAYMENT STATUS:</span>
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${getStatusStyle(reservationStatus)}`}>
                        {reservationStatus}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[#E8EFE9]/60 block text-[10px] font-semibold">PROPERTY</span>
                      <span className="font-bold text-white">{property.title}</span>
                    </div>
                    <div>
                      <span className="text-[#E8EFE9]/60 block text-[10px] font-semibold">GUEST</span>
                      <span className="font-bold text-white">{guestName}</span>
                    </div>
                    <div>
                      <span className="text-[#E8EFE9]/60 block text-[10px] font-semibold">CHECK-IN / CHECK-OUT</span>
                      <span className="font-medium text-white">{checkIn} → {checkOut} ({nights} nights)</span>
                    </div>
                    <div>
                      <span className="text-[#E8EFE9]/60 block text-[10px] font-semibold">PAYMENT METHOD</span>
                      <span className="font-bold text-[#C9A45C] uppercase">{paymentMethod}</span>
                    </div>
                    <div className="col-span-2 border-t border-[#C9A45C]/15 pt-2 flex justify-between items-center text-sm font-bold">
                      <span className="text-white">TOTAL AMOUNT</span>
                      <span className="text-[#C9A45C] text-base">${total.toLocaleString()} USD</span>
                    </div>
                  </div>
                </div>

                {/* 10. CONNECT WITH YOUR PRIVATE CONCIERGE */}
                <div className="space-y-3 pt-2">
                  <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
                    CONNECT WITH YOUR PRIVATE CONCIERGE
                  </h5>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full flex items-center gap-2 transition-all shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" /> WHATSAPP
                    </a>

                    <a
                      href={mailtoUrl}
                      className="bg-[#052923] border border-[#C9A45C]/50 hover:border-[#C9A45C] text-[#FAF8F3] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full flex items-center gap-2 transition-all shadow-md"
                    >
                      <Mail className="w-4 h-4 text-[#C9A45C]" /> EMAIL
                    </a>

                    <a
                      href={smsUrl}
                      className="bg-[#052923] border border-[#C9A45C]/50 hover:border-[#C9A45C] text-[#FAF8F3] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full flex items-center gap-2 transition-all shadow-md"
                    >
                      <Smartphone className="w-4 h-4 text-[#C9A45C]" /> SMS / TEXT
                    </a>

                    <button
                      onClick={copyDetails}
                      className="bg-[#073B32] border border-[#C9A45C]/40 hover:border-[#C9A45C] text-[#C9A45C] font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full flex items-center gap-2 transition-all"
                    >
                      {copiedDetails ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      {copiedDetails ? "COPIED" : "COPY RESERVATION DETAILS"}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onClose}
                    className="bg-[#052923] border border-[#C9A45C]/50 text-[#C9A45C] font-bold text-xs uppercase tracking-[0.2em] px-8 py-3 rounded-full hover:bg-[#C9A45C] hover:text-[#052923] transition-all"
                  >
                    CLOSE WINDOW
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
