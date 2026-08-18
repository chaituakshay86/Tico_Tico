"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, Tag, Compass, MapPin, ShieldCheck, RefreshCw, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Card, Container } from "@/components/ui";
import AdminNav from "@/components/AdminNav";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [propertiesCount, setPropertiesCount] = useState<number>(0);
  const [offersCount, setOffersCount] = useState<number>(0);
  const [experiencesCount, setExperiencesCount] = useState<number>(0);
  const [destinationsCount, setDestinationsCount] = useState<number>(0);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/login");
        return;
      }

      if (user.role !== "ADMIN" && user.role !== "OWNER") {
        router.push("/account");
        return;
      }

      async function fetchAdminMetrics() {
        try {
          const [propsRes, offersRes, expRes, destRes] = await Promise.all([
            fetch("/api/properties"),
            fetch("/api/offers"),
            fetch("/api/experiences"),
            fetch("/api/destinations"),
          ]);

          const [propsData, offersData, expData, destData] = await Promise.all([
            propsRes.json(),
            offersRes.json(),
            expRes.json(),
            destRes.json(),
          ]);

          if (propsData.success) setPropertiesCount(propsData.count || propsData.data?.length || 0);
          if (offersData.success) setOffersCount(offersData.count || offersData.data?.length || 0);
          if (expData.success) setExperiencesCount(expData.count || expData.data?.length || 0);
          if (destData.success) setDestinationsCount(destData.count || destData.data?.length || 0);
        } catch (err) {
          console.error("Failed to load admin metrics:", err);
        } finally {
          setIsLoading(false);
        }
      }

      fetchAdminMetrics();
    }
  }, [user, authLoading, router]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Panel de Administración..." : "Loading Admin Console..."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <AdminNav />
          </div>

          <div className="lg:col-span-3 space-y-8">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <Card variant="light" className="p-8 bg-[#06352A] text-[#FAF8F3] border-[#C89B3C]/30 shadow-xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C89B3C]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C89B3C]" />
                  <span>{isEs ? "CONSOLA ADMINISTRATIVA TICOTICO" : "TICOTICO EXECUTIVE CONSOLE"}</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold">
                  {isEs ? `Panel de Gestión: ${user?.name}` : `Executive Dashboard: ${user?.name}`}
                </h1>
                <p className="text-xs sm:text-sm text-[#E8EFE9]/80 font-light leading-relaxed max-w-2xl">
                  {isEs
                    ? "Gestión centralizada de fincas exclusivas, ofertas de temporada, catálogo de experiencias VIP y regiones de Costa Rica."
                    : "Centralized management console for villa properties, seasonal privileges, VIP experience catalogs, and Costa Rica enclaves."}
                </p>
              </Card>
            </motion.div>

            {/* Metrics Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card variant="light" className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#5F6368] uppercase tracking-wider font-medium">{isEs ? "Fincas" : "Properties"}</span>
                  <Building2 className="w-4 h-4 text-[#C89B3C]" />
                </div>
                <span className="font-serif text-3xl font-bold text-[#06352A] block">{propertiesCount}</span>
                <Link href="/admin/properties" className="text-[10px] text-[#C89B3C] font-bold uppercase tracking-wider hover:underline block">
                  {isEs ? "Gestionar Fincas" : "Manage Properties"} &rarr;
                </Link>
              </Card>

              <Card variant="light" className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#5F6368] uppercase tracking-wider font-medium">{isEs ? "Ofertas" : "Offers"}</span>
                  <Tag className="w-4 h-4 text-[#C89B3C]" />
                </div>
                <span className="font-serif text-3xl font-bold text-[#06352A] block">{offersCount}</span>
                <Link href="/admin/offers" className="text-[10px] text-[#C89B3C] font-bold uppercase tracking-wider hover:underline block">
                  {isEs ? "Gestionar Ofertas" : "Manage Offers"} &rarr;
                </Link>
              </Card>

              <Card variant="light" className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#5F6368] uppercase tracking-wider font-medium">{isEs ? "Experiencias" : "Experiences"}</span>
                  <Compass className="w-4 h-4 text-[#C89B3C]" />
                </div>
                <span className="font-serif text-3xl font-bold text-[#06352A] block">{experiencesCount}</span>
                <Link href="/admin/experiences" className="text-[10px] text-[#C89B3C] font-bold uppercase tracking-wider hover:underline block">
                  {isEs ? "Gestionar Experiencias" : "Manage Experiences"} &rarr;
                </Link>
              </Card>

              <Card variant="light" className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#5F6368] uppercase tracking-wider font-medium">{isEs ? "Destinos" : "Destinations"}</span>
                  <MapPin className="w-4 h-4 text-[#C89B3C]" />
                </div>
                <span className="font-serif text-3xl font-bold text-[#06352A] block">{destinationsCount}</span>
                <Link href="/admin/destinations" className="text-[10px] text-[#C89B3C] font-bold uppercase tracking-wider hover:underline block">
                  {isEs ? "Gestionar Destinos" : "Manage Enclaves"} &rarr;
                </Link>
              </Card>
            </div>

            {/* Quick Actions Card */}
            <Card variant="light" className="p-8 space-y-4 border-[#C89B3C]/30">
              <h2 className="font-serif text-2xl font-bold text-[#06352A]">
                {isEs ? "Acciones Rápidas de Administración" : "Executive Quick Actions"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <Link
                  href="/admin/properties"
                  className="p-4 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] hover:border-[#06352A] transition-all flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#06352A]"
                >
                  <span>{isEs ? "+ Crear Nueva Finca" : "+ Create New Villa"}</span>
                  <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
                </Link>

                <Link
                  href="/admin/offers"
                  className="p-4 rounded-xl border border-[#C89B3C]/30 bg-[#FAF8F3] hover:border-[#06352A] transition-all flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#06352A]"
                >
                  <span>{isEs ? "+ Crear Oferta Especial" : "+ Create Privilege Offer"}</span>
                  <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
