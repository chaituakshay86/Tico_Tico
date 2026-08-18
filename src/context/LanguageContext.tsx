"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Locale,
  DEFAULT_LOCALE,
  getLocaleFromPathname,
  generateLocalizedPath,
  isValidLocale,
} from "@/lib/i18n";

interface LanguageContextType {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: (key: string) => string;
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Header & Nav
    "nav.home": "HOME",
    "nav.properties": "PROPERTIES",
    "nav.destinations": "DESTINATIONS",
    "nav.experiences": "EXPERIENCES",
    "nav.offers": "OFFERS",
    "nav.about": "ABOUT US",
    "nav.blog": "BLOG",
    "nav.faq": "FAQ",
    "nav.contact": "CONTACT",
    "header.concierge": "VIP Concierge Desk",
    "header.award": "Condé Nast Gold List Winner",
    "header.reserve": "RESERVE ESTATE",
    "header.reserve_villa_now": "RESERVE VILLA NOW",

    // Hero Section
    "hero.badge": "FIND YOUR PRIVATE PARADISE",
    "hero.title_part1": "Your Private Paradise",
    "hero.title_part2": "in Costa Rica",
    "hero.subtitle":
      "Handpicked luxury vacation rentals in Costa Rica's most breathtaking destinations, with personalized service and unforgettable experiences.",
    "hero.cta_primary": "CHECK AVAILABILITY",
    "hero.cta_secondary": "EXPLORE PROPERTIES",

    // Search Component
    "search.badge": "RESERVE YOUR PRIVATE STAY",
    "search.destination": "Destination",
    "search.all_destinations": "All Costa Rica",
    "search.check_in": "Check-in",
    "search.check_out": "Check-out",
    "search.dates": "Dates",
    "search.guests": "Guests",
    "search.guests_couples": "2 Guests (Couples)",
    "search.guests_family": "4 - 6 Guests (Family)",
    "search.guests_large": "8+ Guests (Large Estate)",
    "search.submit": "CHECK AVAILABILITY",

    // Featured Section
    "featured.badge": "HANDPICKED RESIDENCES",
    "featured.title": "Featured Luxury Estates",
    "featured.view_all": "VIEW ALL PROPERTIES →",

    // Destination Section
    "destinations.badge": "PRIME LOCATIONS",
    "destinations.title": "Explore Costa Rica's Iconic Havens",
    "destinations.subtitle":
      "From the Pacific gold coast of Peninsula Papagayo to the bio-diverse canopies of Manuel Antonio and Nosara.",
    "destinations.private_estates": "Private Estates",
    "destinations.explore_btn": "Explore Estates",

    // Why Book Direct
    "why.badge": "THE TICOTICO ADVANTAGE",
    "why.title": "Why Reserve Directly With Us",
    "why.subtitle":
      "Elevating your Costa Rica vacation from a trip to an unexcelled luxury journey.",
    "why.benefit1.title": "Guaranteed Lowest Direct Rates",
    "why.benefit1.desc":
      "Bypassing third-party commissions allows us to offer direct guests up to 15% rate savings and exclusive perks.",
    "why.benefit2.title": "24/7 Dedicated Private Concierge",
    "why.benefit2.desc":
      "From private jet transfers to personal chef provisioning and custom yacht charters, your concierge manages every detail.",
    "why.benefit3.title": "Flexible VIP Cancellation Terms",
    "why.benefit3.desc":
      "Enjoy stress-free travel planning with customized high-value protection terms tailored for luxury travelers.",
    "why.benefit4.title": "Complimentary Chef Breakfast & Spa Credit",
    "why.benefit4.desc":
      "Direct bookings receive daily gourmet chef-prepared organic breakfast and $300 wellness spa treatment credits.",

    // Testimonials
    "testimonials.badge": "GUEST TESTIMONIALS",
    "testimonials.title": "Unforgettable Sanctuary Stories",
    "testimonials.subtitle": "Hear from discerning travelers who experienced paradise with TicoTico.",

    // Newsletter
    "newsletter.badge": "EXCLUSIVES & INSPIRATION",
    "newsletter.title": "Join the TicoTico Private Circle",
    "newsletter.subtitle": "Receive confidential luxury villa releases, seasonal offers, and Costa Rica insider guides.",
    "newsletter.placeholder": "Enter your email address...",
    "newsletter.button": "Subscribe",
    "newsletter.success": "Thank you for subscribing to our Private Circle.",

    // Footer
    "footer.desc":
      "TicoTico Costa Rica curates the finest collection of private beachfront estates, jungle sanctuaries, and ultra-luxury eco-reserves across Central America.",
    "footer.guarantee": "100% Direct Villa Guarantee",
    "footer.helicopter": "VIP Airport Helicopter Service",
    "footer.nav_title": "Navigation",
    "footer.dest_title": "Destinations",
    "footer.vip_contact": "VIP Contact",
    "footer.rights": "All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",

    // Property Card & Details
    "card.per_night": "/ night",
    "card.beds": "Beds",
    "card.baths": "Baths",
    "card.guests": "Guests",
    "card.explore": "EXPLORE RESIDENCE",

    // Common Buttons
    "btn.view_details": "View Details",
    "btn.book_now": "Book Now",
    "btn.back": "Back to Properties",
  },
  es: {
    // Header & Nav
    "nav.home": "INICIO",
    "nav.properties": "PROPIEDADES",
    "nav.destinations": "DESTINOS",
    "nav.experiences": "EXPERIENCIAS",
    "nav.offers": "OFERTAS",
    "nav.about": "NOSOTROS",
    "nav.blog": "BLOG",
    "nav.faq": "PREGUNTAS FRECUENTES",
    "nav.contact": "CONTACTO",
    "header.concierge": "Atención Concierge VIP",
    "header.award": "Ganador Condé Nast Gold List",
    "header.reserve": "RESERVAR FINCA",
    "header.reserve_villa_now": "RESERVAR VILLA AHORA",

    // Hero Section
    "hero.badge": "ENCUENTRE SU PARAÍSO PRIVADO",
    "hero.title_part1": "Su Paraíso Privado",
    "hero.title_part2": "en Costa Rica",
    "hero.subtitle":
      "Alquileres de vacaciones de lujo seleccionados a mano en los destinos más impresionantes de Costa Rica, con servicio personalizado y experiencias inolvidables.",
    "hero.cta_primary": "CONSULTAR DISPONIBILIDAD",
    "hero.cta_secondary": "EXPLORAR PROPIEDADES",

    // Search Component
    "search.badge": "RESERVE SU ESTANCIA PRIVADA",
    "search.destination": "Destino",
    "search.all_destinations": "Todo Costa Rica",
    "search.check_in": "Llegada",
    "search.check_out": "Salida",
    "search.dates": "Fechas",
    "search.guests": "Huéspedes",
    "search.guests_couples": "2 Huéspedes (Parejas)",
    "search.guests_family": "4 - 6 Huéspedes (Familia)",
    "search.guests_large": "8+ Huéspedes (Finca Grande)",
    "search.submit": "CONSULTAR DISPONIBILIDAD",

    // Featured Section
    "featured.badge": "RESIDENCIAS SELECCIONADAS",
    "featured.title": "Fincas de Lujo Destacadas",
    "featured.view_all": "VER TODAS LAS PROPIEDADES →",

    // Destination Section
    "destinations.badge": "UBICACIONES PRIVILEGIADAS",
    "destinations.title": "Explore los Refugios Icónicos de Costa Rica",
    "destinations.subtitle":
      "Desde la costa dorada de Península Papagayo hasta los doseles de biodiversidad en Manuel Antonio y Nosara.",
    "destinations.private_estates": "Fincas Privadas",
    "destinations.explore_btn": "Explorar Fincas",

    // Why Book Direct
    "why.badge": "LA VENTAJA TICOTICO",
    "why.title": "Por qué Reservar Directamente con Nosotros",
    "why.subtitle":
      "Elevando sus vacaciones en Costa Rica de un viaje a un itinerario de lujo inigualable.",
    "why.benefit1.title": "Tarifas Directas Mínimas Garantizadas",
    "why.benefit1.desc":
      "Al evitar comisiones a terceros, ofrecemos a los huéspedes directos hasta un 15% de ahorro y beneficios exclusivos.",
    "why.benefit2.title": "Concierge Privado Dedicado 24/7",
    "why.benefit2.desc":
      "Desde traslados en jet privado hasta chefs personales y alquiler de yates, su concierge se encarga de cada detalle.",
    "why.benefit3.title": "Términos Flexibles de Cancelación VIP",
    "why.benefit3.desc":
      "Disfrute de una planificación de viaje libre de estrés con términos de protección adaptados a viajeros de alto nivel.",
    "why.benefit4.title": "Desayuno de Chef y Crédito de Spa de Cortesía",
    "why.benefit4.desc":
      "Las reservas directas incluyen desayuno orgánico diario preparado por chef y $300 en créditos para tratamientos de spa.",

    // Testimonials
    "testimonials.badge": "TESTIMONIOS DE HUÉSPEDES",
    "testimonials.title": "Historias Inolvidables en el Paraíso",
    "testimonials.subtitle": "Escuche a viajeros exigentes que vivieron el paraíso con TicoTico.",

    // Newsletter
    "newsletter.badge": "EXCLUSIVAS E INSPIRACIÓN",
    "newsletter.title": "Únase al Círculo Privado TicoTico",
    "newsletter.subtitle": "Reciba lanzamientos confidenciales de villas de lujo, ofertas de temporada y guías de Costa Rica.",
    "newsletter.placeholder": "Ingrese su correo electrónico...",
    "newsletter.button": "Suscribirse",
    "newsletter.success": "Gracias por suscribirse a nuestro Círculo Privado.",

    // Footer
    "footer.desc":
      "TicoTico Costa Rica cura la mejor colección de fincas privadas frente al mar, refugios en la selva y eco-reservas de ultra lujo en Centroamérica.",
    "footer.guarantee": "Garantía Villa Directa 100%",
    "footer.helicopter": "Servicio de Helicóptero VIP",
    "footer.nav_title": "Navegación",
    "footer.dest_title": "Destinos",
    "footer.vip_contact": "Contacto VIP",
    "footer.rights": "Todos los derechos reservados.",
    "footer.privacy": "Política de Privacidad",
    "footer.terms": "Términos del Servicio",

    // Property Card & Details
    "card.per_night": "/ noche",
    "card.beds": "Camas",
    "card.baths": "Baños",
    "card.guests": "Huéspedes",
    "card.explore": "EXPLORAR RESIDENCIA",

    // Common Buttons
    "btn.view_details": "Ver Detalles",
    "btn.book_now": "Reservar Ahora",
    "btn.back": "Volver a Propiedades",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname() || "/";
  const router = useRouter();

  // Compute locale from current URL route pathname
  const currentPathLocale = getLocaleFromPathname(pathname);
  const [lang, setLangState] = useState<Locale>(currentPathLocale);

  useEffect(() => {
    setLangState(currentPathLocale);
  }, [currentPathLocale]);

  const setLang = (newLang: Locale) => {
    if (!isValidLocale(newLang)) return;
    setLangState(newLang);
    localStorage.setItem("ticotico_lang", newLang);

    // Context-preserving page URL navigation
    const targetPath = generateLocalizedPath(pathname, newLang);
    router.push(targetPath);
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations["en"]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
