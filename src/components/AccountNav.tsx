"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, User, Calendar, Bell, Settings, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

export default function AccountNav() {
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
    { label: isEs ? "Resumen" : "Overview", href: "/account", icon: LayoutDashboard },
    { label: isEs ? "Mi Perfil" : "Profile", href: "/account/profile", icon: User },
    { label: isEs ? "Mis Reservas" : "My Bookings", href: "/account/bookings", icon: Calendar },
    { label: isEs ? "Notificaciones" : "Notifications", href: "/account/notifications", icon: Bell },
    { label: isEs ? "Configuración" : "Settings", href: "/account/settings", icon: Settings },
  ];

  return (
    <div className="bg-[#FFFFFF] border border-[#C89B3C]/25 rounded-[24px] p-6 space-y-6 shadow-sm">
      <div className="flex items-center gap-3 border-b border-[#C89B3C]/15 pb-4">
        <div className="w-12 h-12 rounded-full bg-[#06352A] text-[#C89B3C] font-serif font-bold text-xl flex items-center justify-center">
          {user?.name ? user.name.charAt(0).toUpperCase() : "G"}
        </div>
        <div className="overflow-hidden">
          <h3 className="font-serif font-bold text-[#06352A] text-base truncate">{user?.name || "Guest"}</h3>
          <span className="text-[10px] text-[#5F6368] block truncate">{user?.email || "guest@example.com"}</span>
          <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-[#C89B3C] mt-0.5">
            <ShieldCheck className="w-3 h-3 text-[#C89B3C]" />
            {user?.role || "GUEST"} MEMBER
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
                  ? "bg-[#06352A] text-[#FAF8F3] shadow-md"
                  : "text-[#06352A] hover:bg-[#FAF8F3] hover:text-[#C89B3C]"
              }`}
            >
              <Icon className="w-4 h-4 text-[#C89B3C]" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-700 hover:bg-red-50 transition-all text-left focus-ring"
        >
          <LogOut className="w-4 h-4 text-red-600" />
          <span>{isEs ? "Cerrar Sesión" : "Sign Out"}</span>
        </button>
      </nav>
    </div>
  );
}
