"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  HelpCircle,
  Search,
  ChevronDown,
  Sparkles,
  Phone,
  MessageSquare,
  Compass,
  ArrowRight,
  ShieldCheck,
  Building,
  CreditCard,
  Calendar,
  Clock,
  Heart,
  Plane,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";
import { generateBreadcrumbJsonLd, generateFaqJsonLd } from "@/lib/seo/jsonLd";
import { CmsFaq, cmsRepository } from "@/lib/cms";

// Supported Categories with Display Icons
const CATEGORIES = [
  { id: "all", label: "All Questions", labelEs: "Todas las Preguntas", icon: HelpCircle },
  { id: "booking", label: "Booking", labelEs: "Reservas", icon: Calendar },
  { id: "properties", label: "Properties", labelEs: "Propiedades", icon: Building },
  { id: "checkin", label: "Check-in & Check-out", labelEs: "Llegada y Salida", icon: Clock },
  { id: "payments", label: "Payments", labelEs: "Pagos", icon: CreditCard },
  { id: "cancellation", label: "Cancellation", labelEs: "Cancelación", icon: ShieldCheck },
  { id: "experiences", label: "Experiences", labelEs: "Experiencias", icon: Sparkles },
  { id: "concierge", label: "Concierge", labelEs: "Concierge VIP", icon: Phone },
  { id: "travel", label: "Costa Rica Travel", labelEs: "Viaje a Costa Rica", icon: Plane },
  { id: "loyalty", label: "Loyalty", labelEs: "Círculo Privado", icon: Heart },
];

// High quality fallback FAQ data matching CMS structure
const FALLBACK_FAQS: CmsFaq[] = [
  {
    id: "faq-1",
    category: "booking",
    order: 1,
    question: "How do I reserve a private estate with TicoTico?",
    questionEs: "¿Cómo reservo una finca privada con TicoTico?",
    answer:
      "You can reserve directly through our platform by selecting your preferred estate, dates, and number of guests. Alternatively, connect directly with our 24/7 VIP Concierge Desk for tailored assistance.",
    answerEs:
      "Puede reservar directamente en nuestra plataforma seleccionando su finca, fechas y número de huéspedes. También puede comunicarse con nuestro equipo de Concierge VIP 24/7.",
  },
  {
    id: "faq-2",
    category: "booking",
    order: 2,
    question: "Can I request custom travel dates or multi-week stays?",
    questionEs: "¿Puedo solicitar fechas personalizadas o estadías de varias semanas?",
    answer:
      "Yes. We specialize in custom long-term stays and multi-destination Costa Rica itineraries. Contact our concierge team for custom rate privileges.",
    answerEs:
      "Sí. Nos especializamos en estadías prolongadas e itinerarios de múltiples destinos en Costa Rica. Contáctenos para beneficios de tarifas especiales.",
  },
  {
    id: "faq-3",
    category: "properties",
    order: 3,
    question: "What amenities are included in TicoTico luxury sanctuaries?",
    questionEs: "¿Qué comodidades están incluidas en las fincas de lujo TicoTico?",
    answer:
      "Our handpicked sanctuaries feature private infinity pools, high-speed Wi-Fi, air conditioning, daily housekeeping, organic bath amenities, and dedicated personal host support.",
    answerEs:
      "Nuestras residencias cuentan con piscinas infinitas privadas, Wi-Fi de alta velocidad, aire acondicionado, limpieza diaria, amenidades orgánicas y anfitrión personal dedicado.",
  },
  {
    id: "faq-4",
    category: "properties",
    order: 4,
    question: "Are TicoTico private estates suitable for families or large groups?",
    questionEs: "¿Las residencias son adecuadas para familias o grupos grandes?",
    answer:
      "Absolutely. Our portfolio ranges from romantic 2-bedroom oceanfront villas to expansive 10+ bedroom private estates equipped with private chef kitchens and nanny quarters.",
    answerEs:
      "Por supuesto. Nuestra colección incluye desde villas románticas frente al mar hasta grandes fincas de más de 10 dormitorios con cocina para chefs y alojamiento para personal.",
  },
  {
    id: "faq-5",
    category: "checkin",
    order: 5,
    question: "What are the standard check-in and check-out times?",
    questionEs: "¿Cuáles son los horarios estándar de entrada y salida?",
    answer:
      "Standard check-in is at 3:00 PM and check-out is at 11:00 AM. Flexible early check-in or late check-out can be arranged upon request based on availability.",
    answerEs:
      "El horario estándar de entrada es a las 3:00 PM y salida a las 11:00 AM. Se pueden coordinar horarios flexibles bajo solicitud según disponibilidad.",
  },
  {
    id: "faq-6",
    category: "checkin",
    order: 6,
    question: "Is private airport transfer or helicopter access available?",
    questionEs: "¿Hay transporte privado desde el aeropuerto o servicio de helicóptero?",
    answer:
      "Yes. Your dedicated concierge host can coordinate luxury SUV airport transfers or direct private helicopter flights to estate helipads.",
    answerEs:
      "Sí. Su anfitrión de concierge coordinará traslados en SUV de lujo o vuelos privados en helicóptero directamente a los helipuertos de la finca.",
  },
  {
    id: "faq-7",
    category: "payments",
    order: 7,
    question: "What payment methods are supported for reservations?",
    questionEs: "¿Qué métodos de pago son aceptados para las reservas?",
    answer:
      "We accept major credit cards (Visa, Mastercard, American Express), bank wire transfers, and verified digital payment options with 256-bit encryption.",
    answerEs:
      "Aceptamos tarjetas de crédito principales (Visa, Mastercard, American Express), transferencias bancarias y opciones digitales verificadas con encriptación de 256 bits.",
  },
  {
    id: "faq-8",
    category: "payments",
    order: 8,
    question: "When is the remaining booking balance due?",
    questionEs: "¿Cuándo se debe cancelar el saldo restante de la reserva?",
    answer:
      "A 50% deposit locks in your dates upon booking. The remaining balance is due 30 days prior to your arrival date.",
    answerEs:
      "Un depósito del 50% asegura sus fechas al reservar. El saldo restante se cancela 30 días antes de su fecha de llegada.",
  },
  {
    id: "faq-9",
    category: "cancellation",
    order: 9,
    question: "What is TicoTico's VIP cancellation and refund policy?",
    questionEs: "¿Cuál es la política de cancelación y reembolso VIP de TicoTico?",
    answer:
      "Cancellations made 60+ days prior to check-in receive a 100% refund (minus processing fees). Cancellations between 30–60 days receive a 50% credit valid for 12 months.",
    answerEs:
      "Cancelaciones con más de 60 días de anticipación reciben reembolso del 100% (menos tarifas bancarias). Cancelaciones entre 30 y 60 días reciben crédito del 50% válido por 12 meses.",
  },
  {
    id: "faq-10",
    category: "experiences",
    order: 10,
    question: "Can TicoTico arrange private chefs, yacht charters, or excursions?",
    questionEs: "¿TicoTico puede coordinar chefs privados, yates o excursiones?",
    answer:
      "Yes. Our concierge team curates complete in-villa dining, private yacht charters, guided rainforest canopy tours, and wellness spa treatments.",
    answerEs:
      "Sí. Nuestro equipo organiza gastronomía privada en villa, alquiler de yates, recorridos en la selva y tratamientos de spa de bienestar.",
  },
  {
    id: "faq-11",
    category: "concierge",
    order: 11,
    question: "How do I contact my dedicated 24/7 Private Concierge host?",
    questionEs: "¿Cómo contacto a mi anfitrión de Concierge Privado 24/7?",
    answer:
      "Once your booking is confirmed, you are assigned a dedicated concierge host available via direct phone, WhatsApp, or email 24 hours a day.",
    answerEs:
      "Al confirmar su reserva, se le asigna un anfitrión dedicado disponible por teléfono directo, WhatsApp o correo las 24 horas.",
  },
  {
    id: "faq-12",
    category: "travel",
    order: 12,
    question: "Which airport should I fly into for Peninsula Papagayo or Manuel Antonio?",
    questionEs: "¿A qué aeropuerto debo volar para Península Papagayo o Manuel Antonio?",
    answer:
      "For Peninsula Papagayo and Guanacaste estates, fly into Guanacaste Airport (LIR). For Manuel Antonio, fly into Juan Santamaría International Airport (SJO).",
    answerEs:
      "Para Península Papagayo y Guanacaste, vuele al Aeropuerto de Guanacaste (LIR). Para Manuel Antonio, vuele al Aeropuerto Internacional Juan Santamaría (SJO).",
  },
  {
    id: "faq-13",
    category: "loyalty",
    order: 13,
    question: "What privileges do members of the TicoTico Private Circle receive?",
    questionEs: "¿Qué beneficios reciben los miembros del Círculo Privado TicoTico?",
    answer:
      "Private Circle members enjoy priority booking releases, up to 15% direct rate privileges, complimentary spa credits, and executive airport transfers.",
    answerEs:
      "Los miembros del Círculo Privado disfrutan de prioridad de reserva, hasta 15% de descuento directo, créditos de spa y traslados ejecutivos.",
  },
];

export default function FaqPage() {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  // State
  const [faqs, setFaqs] = useState<CmsFaq[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

  // Fetch FAQ from Sanity CMS
  useEffect(() => {
    async function loadFaqs() {
      try {
        const cmsFaqs = await cmsRepository.getFaqs();
        if (cmsFaqs && cmsFaqs.length > 0) {
          setFaqs(cmsFaqs);
        } else {
          setFaqs(FALLBACK_FAQS);
        }
      } catch {
        setFaqs(FALLBACK_FAQS);
      } finally {
        setLoading(false);
      }
    }
    loadFaqs();
  }, []);

  // Filter FAQs based on search and selected category
  const filteredFaqs = faqs.filter((faq) => {
    const questionText = (isEs ? faq.questionEs || faq.question : faq.question).toLowerCase();
    const answerText = (isEs ? faq.answerEs || faq.answer : faq.answer).toLowerCase();
    const query = searchQuery.trim().toLowerCase();

    const matchesCategory =
      selectedCategory === "all" ||
      (faq.category && faq.category.toLowerCase() === selectedCategory.toLowerCase());

    const matchesSearch =
      !query || questionText.includes(query) || answerText.includes(query);

    return matchesCategory && matchesSearch;
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Structured Data
  const breadcrumbs = [
    { name: isEs ? "Inicio" : "Home", item: "/" },
    { name: isEs ? "Preguntas Frecuentes" : "FAQ", item: "/faq" },
  ];

  const visibleFaqItems = filteredFaqs.map((faq) => ({
    question: isEs ? faq.questionEs || faq.question : faq.question,
    answer: isEs ? faq.answerEs || faq.answer : faq.answer,
  }));

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E1E1E] selection:bg-[#C89B3C] selection:text-[#06352A]">
      {/* Inject Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbJsonLd(breadcrumbs)),
        }}
      />
      {visibleFaqItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateFaqJsonLd(visibleFaqItems)),
          }}
        />
      )}

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[480px] lg:min-h-[540px] w-full flex items-center justify-center overflow-hidden pt-28 pb-16 border-b border-[#C89B3C]/20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2400&q=90"
            alt="TicoTico luxury Costa Rica resort background"
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06352A]/95 via-[#06352A]/85 to-[#0B4D3B]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06352A] via-transparent to-black/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-[#06352A]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C89B3C] backdrop-blur-md shadow-md"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>{isEs ? "CENTRO DE AYUDA Y PREGUNTAS" : "GUEST KNOWLEDGE & FAQ"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#FAF8F3]"
          >
            {isEs ? "Preguntas Frecuentes" : "Frequently Asked Questions"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base sm:text-lg text-[#E8EFE9]/90 max-w-2xl mx-auto leading-relaxed font-light"
          >
            {isEs
              ? "Encuentre respuestas claras sobre el proceso de reserva, experiencias personalizadas, términos de cancelación y servicios de concierge."
              : "Everything you need to know about reserving private sanctuaries, tailored chef itineraries, cancellation terms, and VIP concierge services."}
          </motion.p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="pt-2 max-w-xl mx-auto"
          >
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-[#C89B3C] absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder={
                  isEs
                    ? "Buscar por tema, palabra clave (ej. depósito, chef, helicóptero)..."
                    : "Search by question, keyword (e.g. deposit, chef, helicopter)..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FFFFFF] border border-[#C89B3C]/40 rounded-2xl pl-12 pr-10 py-4 text-xs sm:text-sm text-[#1E1E1E] placeholder-[#5F6368]/70 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none shadow-xl transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-[#5F6368] hover:text-[#06352A] p-1"
                  aria-label="Clear Search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CATEGORY TABS & FAQ ACCORDION SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-12">
        {/* Category Pills Slider */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-none border-b border-[#C89B3C]/15">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none cursor-pointer ${
                  isSelected
                    ? "bg-[#06352A] text-[#FAF8F3] shadow-md border border-[#C89B3C]"
                    : "bg-[#FFFFFF] text-[#06352A] border border-[#C89B3C]/20 hover:border-[#C89B3C]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-[#C89B3C]" : "text-[#06352A]"}`} />
                <span>{isEs ? cat.labelEs : cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Loading State */}
        {loading ? (
          <LoadingState
            message={isEs ? "Cargando Preguntas Frecuentes..." : "Loading FAQ Repository..."}
            submessage={isEs ? "Obteniendo datos del CMS..." : "Retrieving knowledge content..."}
          />
        ) : filteredFaqs.length === 0 ? (
          /* Empty Search State */
          <EmptyState
            variant="search"
            title={isEs ? "No se encontraron preguntas" : "No Matching Questions Found"}
            description={
              isEs
                ? `No encontramos resultados para "${searchQuery}". Intente ajustar los términos de búsqueda o contacte directamente a nuestro Concierge.`
                : `We couldn't find any questions matching "${searchQuery}". Try broadening your search or connect with our Concierge.`
            }
            actionLabel={isEs ? "VER TODAS LAS PREGUNTAS" : "CLEAR SEARCH FILTERS"}
            onAction={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
          />
        ) : (
          /* Accordion List */
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredFaqs.map((faq, index) => {
              const isOpen = !!openItems[faq.id];
              const question = isEs ? faq.questionEs || faq.question : faq.question;
              const answer = isEs ? faq.answerEs || faq.answer : faq.answer;
              const categoryObj = CATEGORIES.find(
                (c) => c.id.toLowerCase() === (faq.category || "").toLowerCase()
              );

              return (
                <div
                  key={faq.id || index}
                  className={`bg-[#FFFFFF] rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm ${
                    isOpen
                      ? "border-[#C89B3C] ring-1 ring-[#C89B3C]/30"
                      : "border-[#C89B3C]/20 hover:border-[#C89B3C]/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-header-${faq.id}`}
                    className="w-full p-6 text-left flex justify-between items-start gap-4 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none cursor-pointer group"
                  >
                    <div className="space-y-1.5">
                      {categoryObj && (
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C89B3C] block">
                          {isEs ? categoryObj.labelEs : categoryObj.label}
                        </span>
                      )}
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#06352A] group-hover:text-[#0B4D3B] transition-colors leading-snug">
                        {question}
                      </h3>
                    </div>

                    <div
                      className={`w-9 h-9 rounded-full bg-[#06352A]/5 border border-[#C89B3C]/30 flex items-center justify-center text-[#06352A] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-[#06352A] text-[#C89B3C]" : ""
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-header-${faq.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-[#C89B3C]/10 text-xs sm:text-sm text-[#5F6368] leading-relaxed font-light space-y-4">
                          <p>{answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. CLOSING CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-[#FFFFFF] border border-[#C89B3C]/30 rounded-[32px] p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#06352A] border border-[#C89B3C]/40 flex items-center justify-center text-[#C89B3C] mx-auto shadow-md">
            <Sparkles className="w-7 h-7" />
          </div>

          <div className="max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
              {isEs ? "¿TIENE UNA CONSULTA ESPECÍFICA?" : "HAVE A SPECIFIC INQUIRY?"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#06352A]">
              {isEs ? "Nuestro equipo Concierge está a su servicio" : "Our VIP Concierge is Ready to Assist"}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F6368] font-light leading-relaxed">
              {isEs
                ? "Si su pregunta no fue respondida arriba, contacte a nuestros anfitriones personales 24/7."
                : "If your question is not listed above, connect directly with our 24/7 personal estate hosts."}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-lg inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
            >
              <MessageSquare className="w-4 h-4 text-[#C89B3C]" />
              <span>{isEs ? "ENVIAR MENSAJE AL CONCIERGE" : "CONTACT CONCIERGE DESK"}</span>
            </Link>

            <Link
              href="/properties"
              className="bg-[#FAF8F3] hover:bg-[#F3EFE6] border border-[#C89B3C]/50 text-[#06352A] font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-xl transition-all shadow-sm inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
            >
              <Compass className="w-4 h-4 text-[#C89B3C]" />
              <span>{isEs ? "EXPLORAR FINCAS" : "EXPLORE ESTATES"}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
