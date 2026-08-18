"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, Plus, RefreshCw, Trash2, Edit } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button, Card, Container } from "@/components/ui";
import AdminNav from "@/components/AdminNav";

export default function AdminPropertiesPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [properties, setProperties] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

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

      async function fetchProperties() {
        try {
          const res = await fetch("/api/properties");
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setProperties(data.data);
          }
        } catch (err) {
          console.error("Failed to fetch properties:", err);
        } finally {
          setIsLoading(false);
        }
      }

      fetchProperties();
    }
  }, [user, authLoading, router]);

  const handleDelete = async (id: string) => {
    if (!confirm(isEs ? "¿Está seguro de eliminar esta propiedad?" : "Are you sure you want to delete this property?")) return;
    setIsDeleting(id);

    try {
      const res = await fetch(`/api/admin/properties/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setProperties((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert(data.error || "Delete failed");
      }
    } catch {
      alert("Delete failed");
    } finally {
      setIsDeleting(null);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E] flex flex-col justify-center items-center">
        <RefreshCw className="w-8 h-8 text-[#C89B3C] animate-spin mb-4" />
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Propiedades..." : "Loading Properties..."}</p>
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

          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl font-bold text-[#06352A]">
                  {isEs ? "Gestión de Fincas y Propiedades" : "Villa Property Management"}
                </h1>
                <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                  {isEs
                    ? "Administre el catálogo de residencias privadas de TicoTico."
                    : "Create, inspect, and maintain the private estate portfolio."}
                </p>
              </div>
            </div>

            {/* Properties List */}
            <div className="space-y-4">
              {properties.map((p) => (
                <Card key={p.id} variant="light" className="p-6 flex flex-col sm:flex-row justify-between items-stretch gap-6 shadow-sm">
                  {p.heroImage && (
                    <img src={p.heroImage} alt={p.title} className="w-full sm:w-36 h-28 object-cover rounded-xl border border-[#C89B3C]/20" />
                  )}

                  <div className="flex-grow space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#C89B3C] bg-[#06352A] px-2.5 py-0.5 rounded">
                        {p.region}
                      </span>
                      {p.featured && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#06352A]">{p.title}</h3>
                    <p className="text-xs text-[#5F6368]">
                      ${p.pricePerNight?.toLocaleString()} / night • {p.bedrooms} Beds • {p.bathrooms} Baths • Max {p.maxGuests} Guests
                    </p>
                  </div>

                  <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-[#C89B3C]/15 pt-4 sm:pt-0 sm:pl-6">
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      disabled={isDeleting === p.id}
                      className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      title="Delete Property"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
