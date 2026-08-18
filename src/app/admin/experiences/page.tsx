"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Compass, RefreshCw, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Card, Container } from "@/components/ui";
import AdminNav from "@/components/AdminNav";

export default function AdminExperiencesPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const [experiences, setExperiences] = useState<any[]>([]);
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

      async function fetchExperiences() {
        try {
          const res = await fetch("/api/experiences");
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            setExperiences(data.data);
          }
        } catch (err) {
          console.error("Failed to fetch experiences:", err);
        } finally {
          setIsLoading(false);
        }
      }

      fetchExperiences();
    }
  }, [user, authLoading, router]);

  const handleDelete = async (id: string) => {
    if (!confirm(isEs ? "¿Está seguro de eliminar esta experiencia?" : "Are you sure you want to delete this experience?")) return;
    setIsDeleting(id);

    try {
      const res = await fetch(`/api/admin/experiences/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setExperiences((prev) => prev.filter((e) => e.id !== id));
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
        <p className="text-xs text-[#5F6368] uppercase tracking-widest">{isEs ? "Cargando Experiencias..." : "Loading Experiences..."}</p>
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
                {isEs ? "Gestión de Experiencias VIP" : "VIP Experiences Management"}
              </h1>
              <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                {isEs
                  ? "Administre las aventuras marítimas, aviación privada y gastronomía."
                  : "Inspect and manage custom guest experiences across Costa Rica."}
              </p>
            </div>

            <div className="space-y-4">
              {experiences.map((e) => (
                <Card key={e.id} variant="light" className="p-6 flex flex-col sm:flex-row justify-between items-stretch gap-6 shadow-sm">
                  {(e.heroImage || e.image) && (
                    <img src={e.heroImage || e.image} alt={e.title} className="w-full sm:w-36 h-28 object-cover rounded-xl border border-[#C89B3C]/20" />
                  )}

                  <div className="flex-grow space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#C89B3C] bg-[#06352A] px-2.5 py-0.5 rounded">
                        {e.category}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#06352A]">{e.title}</h3>
                    <p className="text-xs text-[#5F6368]">{e.location} • {e.duration} • ${e.startingPrice || e.pricePerPerson} / person</p>
                  </div>

                  <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-[#C89B3C]/15 pt-4 sm:pt-0 sm:pl-6">
                    <button
                      type="button"
                      onClick={() => handleDelete(e.id)}
                      disabled={isDeleting === e.id}
                      className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      title="Delete Experience"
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
