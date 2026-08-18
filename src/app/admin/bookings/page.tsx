"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  RefreshCw,
  Eye,
  User,
  Building2,
  CreditCard,
  AlertCircle,
  X,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Card, Container, Button } from "@/components/ui";
import AdminNav from "@/components/AdminNav";

interface BookingRecord {
  id: string;
  bookingReference: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  taxesAmount: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  specialRequests?: string | null;
  createdAt: string;
  updatedAt: string;
  property: {
    id: string;
    title: string;
    location: string;
    heroImage: string;
    pricePerNight?: number;
  };
  guestInfo?: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
  } | null;
  payment?: {
    id: string;
    amount: number;
    currency: string;
    method: string;
    status: "PENDING" | "PAID" | "REFUNDED" | "FAILED";
    transactionRef?: string | null;
  } | null;
  user?: {
    id: string;
    email: string;
    name?: string | null;
  } | null;
}

export default function AdminBookingsPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [paymentFilter, setPaymentFilter] = useState<string>("ALL");

  // Selected Booking Modal
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [cancelConfirmId, setCancelConfirmId] = useState<string | null>(null);

  // Authorization Check & Fetch Data
  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        setIsLoading(false);
        router.push("/login");
        return;
      }

      const roleUpper = user.role?.toUpperCase() || "";
      const isAuthorizedAdmin =
        roleUpper === "ADMIN" ||
        roleUpper === "OWNER" ||
        roleUpper === "ADMINISTRATOR" ||
        roleUpper === "SUPER_ADMINISTRATOR";

      if (!isAuthorizedAdmin) {
        setIsLoading(false);
        router.push("/account");
        return;
      }

      fetchBookings();
    }
  }, [user, authLoading, router]);

  async function fetchBookings() {
    setIsLoading(true);
    setError(null);
    try {
      const storedToken = token || (typeof window !== "undefined" ? localStorage.getItem("tico_auth_token") : null);
      const headers: Record<string, string> = {};
      if (storedToken) {
        headers["Authorization"] = `Bearer ${storedToken}`;
      }

      const res = await fetch("/api/admin/bookings", { headers });
      const json = await res.json();
      if (json.success) {
        setBookings(json.data || []);
      } else {
        setError(json.error || "Failed to load bookings");
      }
    } catch {
      setError("Network error fetching reservations");
    } finally {
      setIsLoading(false);
    }
  }

  // Handle Booking Status Update
  async function handleUpdateStatus(
    bookingId: string,
    newStatus: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED",
    newPaymentStatus?: "PENDING" | "PAID" | "REFUNDED" | "FAILED"
  ) {
    setIsUpdating(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const storedToken = token || (typeof window !== "undefined" ? localStorage.getItem("tico_auth_token") : null);
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (storedToken) {
        headers["Authorization"] = `Bearer ${storedToken}`;
      }

      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({
          status: newStatus,
          ...(newPaymentStatus ? { paymentStatus: newPaymentStatus } : {}),
        }),
      });

      const json = await res.json();
      if (json.success) {
        setSuccessMsg(
          isEs
            ? `Reserva ${json.data.bookingReference} actualizada exitosamente`
            : `Booking ${json.data.bookingReference} updated successfully`
        );
        // Refresh local bookings list
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? json.data : b))
        );
        if (selectedBooking && selectedBooking.id === bookingId) {
          setSelectedBooking(json.data);
        }
        setCancelConfirmId(null);
      } else {
        setError(json.error || "Failed to update booking status");
      }
    } catch {
      setError("Error updating booking status");
    } finally {
      setIsUpdating(false);
    }
  }

  // Filtered Bookings calculation
  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      // Status Filter
      if (statusFilter !== "ALL" && b.status !== statusFilter) {
        return false;
      }
      // Payment Status Filter
      if (paymentFilter !== "ALL" && (b.payment?.status || "PENDING") !== paymentFilter) {
        return false;
      }
      // Search Term Filter
      if (searchTerm.trim() !== "") {
        const query = searchTerm.toLowerCase().trim();
        const refMatch = b.bookingReference.toLowerCase().includes(query);
        const guestNameMatch = b.guestInfo?.fullName.toLowerCase().includes(query);
        const guestEmailMatch = b.guestInfo?.email.toLowerCase().includes(query);
        const propertyMatch = b.property?.title.toLowerCase().includes(query);
        return Boolean(refMatch || guestNameMatch || guestEmailMatch || propertyMatch);
      }
      return true;
    });
  }, [bookings, statusFilter, paymentFilter, searchTerm]);

  // Metric counts
  const totalCount = bookings.length;
  const pendingCount = bookings.filter((b) => b.status === "PENDING").length;
  const confirmedCount = bookings.filter((b) => b.status === "CONFIRMED").length;
  const cancelledCount = bookings.filter((b) => b.status === "CANCELLED").length;
  const completedCount = bookings.filter((b) => b.status === "COMPLETED").length;

  if (authLoading || (isLoading && bookings.length === 0 && !error)) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest font-semibold">
          {isEs ? "Cargando Gestión de Reservas VIP..." : "Loading Executive Bookings Console..."}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Admin Side Navigation */}
          <div className="lg:col-span-1">
            <AdminNav />
          </div>

          {/* Main Dashboard Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Header Card */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <Card variant="light" className="p-8 bg-[#06352A] text-[#FAF8F3] border-[#C89B3C]/30 shadow-xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C89B3C]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                  <span>{isEs ? "CONSOLA DE RESERVAS VIP" : "VIP RESERVATIONS EXECUTIVE MANAGEMENT"}</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold">
                  {isEs ? "Gestión de Reservas y Concierge" : "Guest Reservations & Concierge Desk"}
                </h1>
                <p className="text-xs sm:text-sm text-[#E8EFE9]/80 font-light leading-relaxed max-w-2xl">
                  {isEs
                    ? "Control central de reservaciones para fincas privadas de Costa Rica. Revise detalles de huéspedes, apruebe estados de estadía y verifique pagos."
                    : "Central reservation system for luxury Costa Rica estates. Review guest dossiers, update stay lifecycle statuses, and manage payments."}
                </p>
              </Card>
            </motion.div>

            {/* Error / Success Feedback Notifications */}
            {error && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Real Data Metrics Overview */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <Card variant="light" className="p-4 space-y-2 text-center">
                <span className="text-[10px] text-[#5F6368] uppercase tracking-wider font-semibold block">
                  {isEs ? "Total Reservas" : "Total Bookings"}
                </span>
                <span className="font-serif text-2xl font-bold text-[#06352A] block">{totalCount}</span>
              </Card>

              <Card variant="light" className="p-4 space-y-2 text-center border-amber-200 bg-amber-50/50">
                <span className="text-[10px] text-amber-800 uppercase tracking-wider font-semibold block">
                  {isEs ? "Pendientes" : "Pending"}
                </span>
                <span className="font-serif text-2xl font-bold text-amber-900 block">{pendingCount}</span>
              </Card>

              <Card variant="light" className="p-4 space-y-2 text-center border-emerald-200 bg-emerald-50/50">
                <span className="text-[10px] text-emerald-800 uppercase tracking-wider font-semibold block">
                  {isEs ? "Confirmadas" : "Confirmed"}
                </span>
                <span className="font-serif text-2xl font-bold text-emerald-900 block">{confirmedCount}</span>
              </Card>

              <Card variant="light" className="p-4 space-y-2 text-center border-blue-200 bg-blue-50/50">
                <span className="text-[10px] text-blue-800 uppercase tracking-wider font-semibold block">
                  {isEs ? "Completadas" : "Completed"}
                </span>
                <span className="font-serif text-2xl font-bold text-blue-900 block">{completedCount}</span>
              </Card>

              <Card variant="light" className="p-4 space-y-2 text-center border-rose-200 bg-rose-50/50 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-rose-800 uppercase tracking-wider font-semibold block">
                  {isEs ? "Canceladas" : "Cancelled"}
                </span>
                <span className="font-serif text-2xl font-bold text-rose-900 block">{cancelledCount}</span>
              </Card>
            </div>

            {/* Filters Bar */}
            <Card variant="light" className="p-6 space-y-4 shadow-sm">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Search Box */}
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={
                      isEs
                        ? "Buscar por código, huésped o villa..."
                        : "Search by ref code, guest, or villa..."
                    }
                    className="w-full bg-[#FAF8F3] pl-9 pr-4 py-2 rounded-xl border border-[#C89B3C]/30 text-xs focus-ring"
                  />
                </div>

                {/* Dropdown Filters */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  <div className="flex items-center gap-1.5 text-xs text-[#5F6368]">
                    <Filter className="w-3.5 h-3.5 text-[#C89B3C]" />
                    <span>{isEs ? "Estado:" : "Status:"}</span>
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-[#FAF8F3] px-3 py-2 rounded-xl border border-[#C89B3C]/30 text-xs focus-ring font-medium"
                  >
                    <option value="ALL">{isEs ? "Todos los estados" : "All Booking Statuses"}</option>
                    <option value="PENDING">PENDING</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>

                  <select
                    value={paymentFilter}
                    onChange={(e) => setPaymentFilter(e.target.value)}
                    className="bg-[#FAF8F3] px-3 py-2 rounded-xl border border-[#C89B3C]/30 text-xs focus-ring font-medium"
                  >
                    <option value="ALL">{isEs ? "Todos los pagos" : "All Payment Statuses"}</option>
                    <option value="PENDING">Payment PENDING</option>
                    <option value="PAID">Payment PAID</option>
                    <option value="REFUNDED">Payment REFUNDED</option>
                    <option value="FAILED">Payment FAILED</option>
                  </select>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={fetchBookings}
                    className="text-[10px] py-2"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Bookings Data Table & Mobile List */}
            {filteredBookings.length === 0 ? (
              <Card variant="light" className="p-12 text-center space-y-4">
                <FileText className="w-12 h-12 text-[#C89B3C] mx-auto opacity-60" />
                <h3 className="font-serif text-xl font-bold text-[#06352A]">
                  {isEs ? "No se encontraron reservas" : "No Reservations Found"}
                </h3>
                <p className="text-xs text-[#5F6368] max-w-md mx-auto font-light">
                  {isEs
                    ? "No hay reservas que coincidan con los criterios de búsqueda o filtros seleccionados."
                    : "There are no reservation records matching your selected search term or filters."}
                </p>
                {(searchTerm || statusFilter !== "ALL" || paymentFilter !== "ALL") && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchTerm("");
                      setStatusFilter("ALL");
                      setPaymentFilter("ALL");
                    }}
                  >
                    {isEs ? "Limpiar Filtros" : "Clear Filters"}
                  </Button>
                )}
              </Card>
            ) : (
              <div className="space-y-4">
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto bg-white rounded-2xl border border-[#C89B3C]/20 shadow-sm">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#06352A] text-[#FAF8F3] uppercase tracking-wider text-[10px] font-bold border-b border-[#C89B3C]/30">
                      <tr>
                        <th className="px-6 py-4">Ref Code</th>
                        <th className="px-6 py-4">Guest</th>
                        <th className="px-6 py-4">Property</th>
                        <th className="px-6 py-4">Dates</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Payment</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0B4D3B]/10">
                      {filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-[#FAF8F3]/80 transition-colors">
                          <td className="px-6 py-4 font-mono font-bold text-[#06352A]">
                            {b.bookingReference}
                          </td>
                          <td className="px-6 py-4 font-semibold text-[#06352A]">
                            {b.guestInfo?.fullName || "Registered User"}
                            <span className="block text-[10px] text-[#5F6368] font-normal">
                              {b.guestInfo?.email || b.user?.email || "N/A"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-[#06352A] font-medium max-w-[180px] truncate">
                            {b.property?.title || "Property"}
                          </td>
                          <td className="px-6 py-4 text-[#5F6368] whitespace-nowrap">
                            {new Date(b.checkIn).toLocaleDateString()} &rarr;{" "}
                            {new Date(b.checkOut).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <StatusBadge status={b.status} />
                          </td>
                          <td className="px-6 py-4">
                            <PaymentBadge status={b.payment?.status || "PENDING"} />
                          </td>
                          <td className="px-6 py-4 font-serif font-bold text-[#06352A] whitespace-nowrap">
                            ${((b.totalAmount || 0) + (b.taxesAmount || 0)).toLocaleString()}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedBooking(b)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] text-[10px] font-bold uppercase tracking-wider transition-all focus-ring"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#C89B3C]" />
                              <span>{isEs ? "Inspeccionar" : "Inspect"}</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards View */}
                <div className="md:hidden space-y-4">
                  {filteredBookings.map((b) => (
                    <Card key={b.id} variant="light" className="p-5 space-y-4 shadow-sm">
                      <div className="flex items-center justify-between border-b border-[#C89B3C]/20 pb-3">
                        <span className="font-mono text-xs font-bold text-[#06352A]">
                          {b.bookingReference}
                        </span>
                        <StatusBadge status={b.status} />
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2 text-[#06352A]">
                          <User className="w-4 h-4 text-[#C89B3C] shrink-0" />
                          <span className="font-semibold">{b.guestInfo?.fullName || "Guest"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#5F6368]">
                          <Building2 className="w-4 h-4 text-[#C89B3C] shrink-0" />
                          <span>{b.property?.title}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#5F6368]">
                          <Calendar className="w-4 h-4 text-[#C89B3C] shrink-0" />
                          <span>
                            {new Date(b.checkIn).toLocaleDateString()} -{" "}
                            {new Date(b.checkOut).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#C89B3C]/20 pt-3">
                        <div>
                          <span className="text-[10px] text-[#5F6368] block uppercase font-medium">
                            Total Estimate
                          </span>
                          <span className="font-serif font-bold text-lg text-[#06352A]">
                            ${((b.totalAmount || 0) + (b.taxesAmount || 0)).toLocaleString()}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedBooking(b)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#06352A] text-[#FAF8F3] text-xs font-bold uppercase tracking-wider focus-ring"
                        >
                          <Eye className="w-4 h-4 text-[#C89B3C]" />
                          <span>{isEs ? "Inspeccionar" : "Inspect"}</span>
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* INSPECT BOOKING DETAIL MODAL */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl border border-[#C89B3C]/30 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto relative"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  setSelectedBooking(null);
                  setCancelConfirmId(null);
                }}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#FAF8F3] hover:bg-gray-200 text-[#06352A] focus-ring"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 border-b border-[#C89B3C]/20 pb-4 pr-10">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-[#06352A] bg-[#FAF8F3] px-3 py-1 rounded-full border border-[#C89B3C]/30">
                    {selectedBooking.bookingReference}
                  </span>
                  <StatusBadge status={selectedBooking.status} />
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                  {isEs ? "Expediente de Reserva VIP" : "VIP Reservation Dossier"}
                </h2>
                <span className="text-[10px] text-[#5F6368] block">
                  Created on: {new Date(selectedBooking.createdAt).toLocaleString()}
                </span>
              </div>

              {/* Guest & Property Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                {/* Guest Info Card */}
                <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#C89B3C]/20 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C89B3C] block">
                    {isEs ? "DATOS DEL HUÉSPED" : "PRIMARY GUEST DOSSIER"}
                  </span>
                  <p className="font-bold text-[#06352A] text-sm">
                    {selectedBooking.guestInfo?.fullName || "Registered Guest"}
                  </p>
                  <p className="text-[#5F6368]">Email: {selectedBooking.guestInfo?.email || selectedBooking.user?.email || "N/A"}</p>
                  <p className="text-[#5F6368]">Phone: {selectedBooking.guestInfo?.phone || "N/A"}</p>
                  <p className="text-[#5F6368]">Guests Count: {selectedBooking.guests} Persons</p>
                </div>

                {/* Property Info Card */}
                <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#C89B3C]/20 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C89B3C] block">
                    {isEs ? "ESTANCIA Y FINCA" : "PROPERTY & DATES"}
                  </span>
                  <p className="font-bold text-[#06352A] text-sm">{selectedBooking.property?.title}</p>
                  <p className="text-[#5F6368]">Location: {selectedBooking.property?.location}</p>
                  <p className="text-[#5F6368]">Check-in: {new Date(selectedBooking.checkIn).toLocaleDateString()}</p>
                  <p className="text-[#5F6368]">Check-out: {new Date(selectedBooking.checkOut).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Special Requests */}
              {selectedBooking.specialRequests && (
                <div className="bg-[#FAF8F3] p-4 rounded-2xl border border-[#C89B3C]/20 space-y-1 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C89B3C] block">
                    {isEs ? "PETICIONES ESPECIALES DE CONCIERGE" : "CONCIERGE SPECIAL REQUESTS"}
                  </span>
                  <p className="text-[#06352A] italic">&ldquo;{selectedBooking.specialRequests}&rdquo;</p>
                </div>
              )}

              {/* Payment Info Card */}
              <div className="bg-[#06352A] text-[#FAF8F3] p-6 rounded-2xl border border-[#C89B3C]/30 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C89B3C]">
                    {isEs ? "ESTADO DE PAGO DE RESERVA" : "RESERVATION PAYMENT SUMMARY"}
                  </span>
                  <PaymentBadge status={selectedBooking.payment?.status || "PENDING"} />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <span className="text-[10px] text-[#E8EFE9]/70 uppercase block">Subtotal</span>
                    <span className="font-semibold">${selectedBooking.totalAmount?.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#E8EFE9]/70 uppercase block">Taxes (13%)</span>
                    <span className="font-semibold">${selectedBooking.taxesAmount?.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#E8EFE9]/70 uppercase block">Total Estimate</span>
                    <span className="font-serif font-bold text-lg text-[#C89B3C]">
                      ${((selectedBooking.totalAmount || 0) + (selectedBooking.taxesAmount || 0)).toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#E8EFE9]/70 uppercase block">Method</span>
                    <span className="font-semibold">{selectedBooking.payment?.method || "CREDIT_CARD"}</span>
                  </div>
                </div>
              </div>

              {/* Admin Actions Section */}
              <div className="border-t border-[#C89B3C]/20 pt-4 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#06352A] block">
                  {isEs ? "ACCIONES ADMINISTRATIVAS DE ESTADO" : "LIFECYCLE MANAGEMENT ACTIONS"}
                </span>

                {cancelConfirmId === selectedBooking.id ? (
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl space-y-3 text-xs text-rose-900">
                    <p className="font-bold">
                      {isEs
                        ? "¿Está seguro de que desea cancelar esta reserva VIP?"
                        : "Are you sure you want to cancel this VIP reservation?"}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(selectedBooking.id, "CANCELLED")}
                        className="bg-rose-700 hover:bg-rose-800 text-white border-none text-[10px]"
                      >
                        {isUpdating ? "Processing..." : isEs ? "Sí, Cancelar Reserva" : "Yes, Cancel Booking"}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCancelConfirmId(null)}
                        className="text-[10px]"
                      >
                        {isEs ? "Mantener Reserva" : "Keep Reservation"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {selectedBooking.status !== "CONFIRMED" && (
                      <Button
                        variant="primary"
                        size="sm"
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(selectedBooking.id, "CONFIRMED", "PAID")}
                        className="text-[10px]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                        {isEs ? "Aprobar y Confirmar" : "Approve & Confirm"}
                      </Button>
                    )}

                    {selectedBooking.status !== "COMPLETED" && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isUpdating}
                        onClick={() => handleUpdateStatus(selectedBooking.id, "COMPLETED", "PAID")}
                        className="text-[10px]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                        {isEs ? "Marcar Completada" : "Mark Stay Completed"}
                      </Button>
                    )}

                    {selectedBooking.status !== "CANCELLED" && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isUpdating}
                        onClick={() => setCancelConfirmId(selectedBooking.id)}
                        className="text-[10px] border-rose-300 text-rose-700 hover:bg-rose-50"
                      >
                        <XCircle className="w-3.5 h-3.5 mr-1" />
                        {isEs ? "Cancelar Reserva" : "Cancel Reservation"}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper Badge Components
function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case "CONFIRMED":
      return (
        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          CONFIRMED
        </span>
      );
    case "COMPLETED":
      return (
        <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 border border-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
          <CheckCircle2 className="w-3 h-3 text-blue-600" />
          COMPLETED
        </span>
      );
    case "CANCELLED":
      return (
        <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
          <XCircle className="w-3 h-3 text-rose-600" />
          CANCELLED
        </span>
      );
    case "PENDING":
    default:
      return (
        <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
          <Clock className="w-3 h-3 text-amber-600" />
          PENDING
        </span>
      );
  }
}

function PaymentBadge({ status }: { status: string }) {
  switch (status) {
    case "PAID":
      return (
        <span className="inline-flex items-center gap-1 bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
          PAID
        </span>
      );
    case "REFUNDED":
      return (
        <span className="inline-flex items-center gap-1 bg-purple-900/60 text-purple-300 border border-purple-500/40 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
          REFUNDED
        </span>
      );
    case "FAILED":
      return (
        <span className="inline-flex items-center gap-1 bg-rose-900/60 text-rose-300 border border-rose-500/40 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
          FAILED
        </span>
      );
    case "PENDING":
    default:
      return (
        <span className="inline-flex items-center gap-1 bg-amber-900/60 text-amber-300 border border-amber-500/40 text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
          UNPAID
        </span>
      );
  }
}
