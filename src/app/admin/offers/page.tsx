"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Tag, RefreshCw, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Card, Container } from "@/components/ui";
import AdminNav from "@/components/AdminNav";

export default function AdminOffersPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [offers, setOffers] = useState<any[]>([]);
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

      async function fetchOffers() {
        try {
          const res = await fetch("/api/offers");
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setOffers(data.data);
          }
        } catch (err) {
          console.error("Failed to fetch offers:", err);
        } finally {
          setIsLoading(false);
        }
      }

      fetchOffers();
    }
  }, [user, authLoading, router]);

  const handleDelete = async (id: string) => {
    if (!confirm(isEs ? "¿Está seguro de eliminar esta oferta?" : "Are you sure you want to delete this offer?")) return;
    setIsDeleting(id);

    try {
      const res = await fetch(`/api/admin/offers/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setOffers((prev) => prev.filter((o) => o.id !== id));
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
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Ofertas..." : "Loading Offers..."}</p>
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
            <div>
              <h1 className="font-serif text-3xl font-bold text-[#06352A]">
                {isEs ? "Gestión de Ofertas y Privilegios" : "Offer Management"}
              </h1>
              <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                {isEs
                  ? "Administre las ofertas exclusivas y códigos promocionales."
                  : "Inspect and manage seasonal privileges and promo codes."}
              </p>
            </div>

            <div className="space-y-4">
              {offers.map((o) => (
                <Card key={o.id} variant="light" className="p-6 flex flex-col sm:flex-row justify-between items-stretch gap-6 shadow-sm">
                  {o.image && (
                    <img src={o.image} alt={o.title} className="w-full sm:w-36 h-28 object-cover rounded-xl border border-[#C89B3C]/20" />
                  )}

                  <div className="flex-grow space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#06352A] bg-[#C89B3C] px-2.5 py-0.5 rounded">
                        {o.discount}
                      </span>
                      <span className="font-mono text-xs text-[#5F6368] bg-[#FAF8F3] border border-[#C89B3C]/30 px-2 py-0.5 rounded">
                        Code: {o.code}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#06352A]">{o.title}</h3>
                    <p className="text-xs text-[#5F6368]">{o.validity} • Min {o.minNights} nights</p>
                  </div>

                  <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-[#C89B3C]/15 pt-4 sm:pt-0 sm:pl-6">
                    <button
                      type="button"
                      onClick={() => handleDelete(o.id)}
                      disabled={isDeleting === o.id}
                      className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      title="Delete Offer"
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
