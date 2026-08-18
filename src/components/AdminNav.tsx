"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Building2, Tag, Compass, MapPin, Calendar, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAuth();
  const { lang } = useLanguage();
  const isEs = lang === "es";

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navItems = [
    { label: isEs ? "Tablero Principal" : "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: isEs ? "Reservas" : "Bookings", href: "/admin/bookings", icon: Calendar },
    { label: isEs ? "Fincas / Propiedades" : "Properties", href: "/admin/properties", icon: Building2 },
    { label: isEs ? "Ofertas Especiales" : "Offers", href: "/admin/offers", icon: Tag },
    { label: isEs ? "Experiencias VIP" : "Experiences", href: "/admin/experiences", icon: Compass },
    { label: isEs ? "Destinos" : "Destinations", href: "/admin/destinations", icon: MapPin },
  ];

  return (
    <div className="bg-[#06352A] text-[#FAF8F3] border border-[#C89B3C]/30 rounded-[24px] p-6 space-y-6 shadow-xl">
      <div className="flex items-center gap-3 border-b border-[#C89B3C]/20 pb-4">
        <div className="w-12 h-12 rounded-full bg-[#C89B3C] text-[#06352A] font-serif font-bold text-xl flex items-center justify-center">
          {user?.name ? user.name.charAt(0).toUpperCase() : "A"}
        </div>
        <div className="overflow-hidden">
          <h3 className="font-serif font-bold text-[#FAF8F3] text-base truncate">{user?.name || "Admin"}</h3>
          <span className="text-[10px] text-[#E8EFE9]/70 block truncate">{user?.email || "admin@example.com"}</span>
          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#C89B3C] mt-0.5">
            <ShieldCheck className="w-3 h-3 text-[#C89B3C]" />
            {user?.role || "ADMIN"} ACCESS
          </span>
        </div>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all focus-ring ${
                isActive
                  ? "bg-[#C89B3C] text-[#06352A] shadow-md"
                  : "text-[#FAF8F3]/90 hover:bg-[#0B4D3B] hover:text-[#C89B3C]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-300 hover:bg-red-900/40 transition-all text-left focus-ring"
        >
          <LogOut className="w-4 h-4 text-red-400" />
          <span>{isEs ? "Cerrar Sesión" : "Sign Out"}</span>
        </button>
      </nav>
    </div>
  );
}
