"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Leaf,
  MapPinned,
  Mountain,
  ShieldCheck,
  Sparkles,
  Trees,
  Waves,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { lang } = useLanguage();

  const storyHighlights = [
    {
      title: lang === "es" ? "Privacidad absoluta" : "Absolute privacy",
      description:
        lang === "es"
          ? "Cada residencia está diseñada para una separación real entre visitas, reuniones y experiencias personales."
          : "Every residence is designed for true separation between visits, gatherings, and deeply personal moments.",
      icon: ShieldCheck,
    },
    {
      title: lang === "es" ? "Naturaleza auténtica" : "Authentic nature",
      description:
        lang === "es"
          ? "Nos inspiramos en la selva, la costa y la elevación de los paisajes para crear refugios inmersivos."
          : "We are inspired by rainforest, coastline, and mountain landscapes to build immersive, grounded sanctuaries.",
      icon: Leaf,
    },
    {
      title: lang === "es" ? "Servicio impecable" : "Seamless service",
      description:
        lang === "es"
          ? "Desde chefs y butler hasta logística de llegada y experiencias privadas, todo está perfectamente coordinado."
          : "From chefs and butlers to arrivals and private experiences, every detail is beautifully orchestrated.",
      icon: Sparkles,
    },
  ];

  const experienceCards = [
    {
      title: lang === "es" ? "Costa del Pacífico" : "Pacific Coast",
      text:
        lang === "es"
          ? "Playas doradas, vistas al océano y villas orientadas al atardecer con una energía serena."
          : "Golden beaches, ocean-facing villas, and effortless sunset energy designed around total ease.",
      icon: Waves,
    },
    {
      title: lang === "es" ? "Selva y volcanes" : "Rainforest & volcanoes",
      text:
        lang === "es"
          ? "Senderos, aguas termales y refugios en la naturaleza para una experiencia más profunda y rejuvenecedora."
          : "Forest trails, hot springs, and secluded retreats that slow the pace and deepen the sense of wonder.",
      icon: Mountain,
    },
    {
      title: lang === "es" ? "Destinos ocultos" : "Hidden destinations",
      text:
        lang === "es"
          ? "Un viaje más íntimo y consciente, lejos de las multitudes, pero cercano a la autenticidad local."
          : "A more intimate and conscious way to travel, away from the crowds and close to local rhythm.",
      icon: Trees,
    },
  ];

  const differencePoints = [
    "100% direct property management with zero sub-leasing",
    "Dedicated local host and on-site concierge for every stay",
    "Private aviation, yacht, and chauffeur coordination on demand",
    "Bespoke culinary, wellness, and nature programming",
  ];

  const differenceCards = [
    {
      label: lang === "es" ? "Selección curada" : "Curated collection",
      desc:
        lang === "es"
          ? "Propiedades elegidas por diseño, ubicación y calidad excepcional."
          : "Residences chosen for design, setting, and exceptional quality.",
      icon: MapPinned,
    },
    {
      label: lang === "es" ? "Servicio local" : "Local expertise",
      desc:
        lang === "es"
          ? "Un equipo que conoce cada destino y sus secretos más valiosos."
          : "A team that knows each destination intimately and personally.",
      icon: Compass,
    },
    {
      label: lang === "es" ? "Hospitalidad real" : "Genuine hospitality",
      desc:
        lang === "es"
          ? "Más que alojamiento: un ritmo diario pensado para su descanso."
          : "More than accommodation: a daily rhythm tailored to your ease.",
      icon: Sparkles,
    },
    {
      label: lang === "es" ? "Bajo medida" : "Tailored for you",
      desc:
        lang === "es"
          ? "Itinerarios, chefs, excursiones y detalles elegidos a medida."
          : "Tailored itineraries, culinary moments, and unforgettable details.",
      icon: Leaf,
    },
  ];

  const journeyMoments = [
    {
      image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80",
      title: lang === "es" ? "Atardeceres románticos" : "Romantic sunsets",
      text:
        lang === "es"
          ? "Vistas al océano, cenas privadas y celebraciones íntimas en villas con diseño excepcional."
          : "Ocean views, candlelit dinners, and intimate celebration spaces shaped for slow luxury.",
    },
    {
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
      title: lang === "es" ? "Aventura en la selva" : "Rainforest adventure",
      text:
        lang === "es"
          ? "Senderos, avistamiento de vida silvestre y experiencias sensoriales que respetan el entorno."
          : "Forest trails, wildlife encounters, and sensory experiences that honor the landscape itself.",
    },
    {
      image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1000&q=80",
      title: lang === "es" ? "Bienestar profundo" : "Deep wellness",
      text:
        lang === "es"
          ? "Aguas termales, rituales de bienestar y un descanso que reencaja su energía diaria."
          : "Hot springs, restorative rituals, and the kind of rest that recalibrates your rhythm.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=90"
              alt="Aerial Costa Rica rainforest landscape"
              className="about-drone-layer h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.3, delay: 0.3 }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,155,60,0.18),transparent_32%),linear-gradient(90deg,rgba(6,53,42,0.82),rgba(11,77,59,0.6),rgba(6,53,42,0.7))]"
          />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FAF8F3] via-[#FAF8F3]/30 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-24 md:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/35 bg-[#06352A]/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#F7F5F1] backdrop-blur-sm"
          >
            <Compass className="h-3.5 w-3.5 text-[#C89B3C]" />
            {lang === "es" ? "BIENVENIDOS A TICO TICO" : "WELCOME TO TICO TICO"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="max-w-4xl font-serif text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-[#FAF8F3] md:text-7xl"
          >
            {lang === "es" ? "Una forma distinta" : "A Different Way"}
            <br />
            <span className="text-[#E5C875]">
              {lang === "es" ? "de vivir Costa Rica" : "to Experience Costa Rica"}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#E8EFE9]/90 md:text-lg"
          >
            {lang === "es"
              ? "Residencias privadas, destinos extraordinarios y experiencias personalizadas pensadas para viajeros que valoran la privacidad, el confort y la autenticidad."
              : "Private residences, extraordinary destinations, and personalized experiences designed for travelers who value privacy, comfort, and authenticity."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/properties"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C89B3C] to-[#D9B56C] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#06352A] transition-all duration-300 hover:scale-[1.02]"
            >
              {lang === "es" ? "EXPLORAR PROPIEDADES" : "EXPLORE OUR PROPERTIES"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/destinations"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5F1]/50 bg-[#06352A]/35 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#FAF8F3] backdrop-blur-sm transition-all duration-300 hover:border-[#C89B3C] hover:text-[#E5C875]"
            >
              {lang === "es" ? "DESCUBRIR COSTA RICA" : "DISCOVER COSTA RICA"}
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C89B3C]">
                {lang === "es" ? "NUESTRA HISTORIA" : "OUR STORY"}
              </span>
              <h2 className="font-serif text-4xl font-bold leading-tight text-[#0B4D3B] md:text-5xl">
                {lang === "es" ? "Costa Rica, vista desde el corazón" : "Costa Rica, seen from the inside"}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#5F6368] md:text-base">
              {lang === "es"
                ? "TicoTico nació con una idea clara: ofrecer una forma más humana y más íntima de descubrir Costa Rica, combinando diseño elegante, respeto por la naturaleza y servicio dedicado."
                : "TicoTico was founded on a clear idea: to offer a more human, more intimate way to discover Costa Rica through refined design, ecological respect, and deeply personal service."}
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="about-image-card relative overflow-hidden rounded-[28px] border border-[#C89B3C]/15 bg-[#F7F5F1]"
            >
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Costa Rica estate"
                className="h-[500px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/35 via-transparent to-transparent" />
            </motion.div>

            <div className="space-y-8">
              {storyHighlights.map(({ title, description, icon: Icon }) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="rounded-[24px] border border-[#C89B3C]/10 bg-[#FFFFFF] p-6 shadow-[0_18px_50px_rgba(11,77,59,0.04)]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F5F1] text-[#0B4D3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-serif text-2xl font-semibold text-[#06352A]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#5F6368]">{description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F1] px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C89B3C]">
                {lang === "es" ? "NUESTRA FILOSOFÍA" : "OUR PHILOSOPHY"}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-bold text-[#06352A] md:text-5xl">
                {lang === "es" ? "Elegancia con propósito" : "Luxury with a deeper purpose"}
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {experienceCards.map(({ title, text, icon: Icon }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="rounded-[28px] border border-[#C89B3C]/12 bg-[#FAF8F3] p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#06352A] text-[#C89B3C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 font-serif text-2xl font-semibold text-[#06352A]">{title}</h3>
                <p className="text-sm leading-relaxed text-[#5F6368]">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative overflow-hidden rounded-[30px] border border-[#C89B3C]/20 bg-[#F7F5F1]"
            >
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
                alt="Secluded luxury villa surrounded by rainforest and ocean view"
                className="h-[580px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06352A]/40 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C89B3C]">
                {lang === "es" ? "PRIVACIDAD Y ARMONÍA" : "UNCOMPROMISING PRIVACY"}
              </span>
              <h2 className="font-serif text-4xl font-bold leading-tight text-[#06352A] md:text-5xl">
                {lang === "es"
                  ? "Privacidad absoluta y armonía ecológica"
                  : "Uncompromising Privacy & Ecological Harmony"}
              </h2>
              <p className="text-base leading-relaxed text-[#5F6368]">
                {lang === "es"
                  ? "Nuestra colección destaca por la integración de villas privadas con paisajes naturales intactos. Cada propiedad está pensada para desaparecer en el entorno y ofrecer un descanso profundo, sin sacrificar el confort."
                  : "Our collection is defined by the seamless integration of private villas with untouched natural landscapes. Each property is designed to disappear into its setting while delivering deep rest, quiet confidence, and exceptional comfort."}
              </p>

              <div className="space-y-4">
                {differencePoints.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#C89B3C]/10 bg-[#FFFFFF] p-4">
                    <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#E8EFE9] text-[#0B4D3B]">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <p className="text-sm leading-relaxed text-[#1E1E1E]">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#06352A] px-6 py-24 text-[#FAF8F3] md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C89B3C]">
              {lang === "es" ? "LA DIFERENCIA TICOTICO" : "THE TICOTICO DIFFERENCE"}
            </span>
            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">
              {lang === "es" ? "Experiencias diseñadas con precisión" : "Experiences designed with precision"}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {differenceCards.map(({ label, desc, icon: Icon }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-[26px] border border-[#C89B3C]/18 bg-[#0B4D3B]/35 p-6"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF8F3] text-[#06352A]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-serif text-2xl font-semibold text-[#FAF8F3]">{label}</h3>
                <p className="text-sm leading-relaxed text-[#E8EFE9]/80">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C89B3C]">
                {lang === "es" ? "EXPERIENCIAS" : "COSTA RICA EXPERIENCES"}
              </span>
              <h2 className="mt-3 font-serif text-4xl font-bold text-[#06352A] md:text-5xl">
                {lang === "es" ? "Un viaje que se siente vivo" : "A journey that feels alive"}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#5F6368] md:text-base">
              {lang === "es"
                ? "Cada recorrido combina tranquilidad, naturaleza y gastronomía de alta gama, diseñados para sorprender sin afectar el pulso natural del país."
                : "Each itinerary blends serenity, nature, and elevated dining to surprise without disturbing the natural rhythm of the country."}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {journeyMoments.map((item) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="overflow-hidden rounded-[30px] border border-[#C89B3C]/12 bg-[#FFFFFF] shadow-[0_24px_60px_rgba(6,53,42,0.04)]"
              >
                <img src={item.image} alt={item.title} className="h-72 w-full object-cover" />
                <div className="p-7">
                  <h3 className="mb-3 font-serif text-2xl font-semibold text-[#06352A]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5F6368]">{item.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F5F1] px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C89B3C]">
                {lang === "es" ? "NUESTRO COMPROMISO" : "OUR COMMITMENT"}
              </span>
              <h2 className="font-serif text-4xl font-bold text-[#06352A] md:text-5xl">
                {lang === "es" ? "Hospitalidad que cuida a la tierra" : "Hospitality that respects the land"}
              </h2>
              <p className="text-base leading-relaxed text-[#5F6368]">
                {lang === "es"
                  ? "Cada estancia se organiza pensando en la sostenibilidad real: energía renovable, cocina local, materiales naturales y una relación respetuosa con la comunidad." 
                  : "Every stay is planned with real sustainability in mind: renewable energy, local culinary sourcing, natural materials, and a respectful relationship with the communities we work alongside."}
              </p>
              <div className="space-y-4">
                {[
                  lang === "es" ? "Energía y agua gestionadas con eficiencia" : "Renewable energy and mindful water use",
                  lang === "es" ? "Productos locales y cocina basada en temporada" : "Local ingredients and seasonal culinary experiences",
                  lang === "es" ? "Apoyo a la conservación de la fauna y la selva" : "Active support for wildlife and rainforest conservation",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3 text-sm text-[#1E1E1E]">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C89B3C]/15 text-[#0B4D3B]">
                      <Leaf className="h-3.5 w-3.5" />
                    </div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-[30px] border border-[#C89B3C]/15 bg-[#06352A] p-8 text-[#FAF8F3] shadow-[0_24px_70px_rgba(6,53,42,0.12)]"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80"
                alt="Luxury Costa Rica villa with infinity pool and jungle views"
                className="mb-8 h-[360px] w-full rounded-[22px] object-cover"
              />
              <p className="font-serif text-2xl leading-relaxed text-[#FAF8F3] md:text-3xl">
                “{lang === "es"
                  ? "Nos dedicamos a crear experiencias de lujo que sean profundamente humanas, sostenibles y memorables para cada huésped."
                  : "We craft luxury experiences that are deeply human, deeply sustainable, and deeply memorable for every guest."}”
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 pt-8">
        <div className="mx-auto max-w-5xl rounded-[32px] bg-[#06352A] px-8 py-14 text-center text-[#FAF8F3] shadow-[0_30px_80px_rgba(6,53,42,0.14)] md:px-12">
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C89B3C]">
            {lang === "es" ? "LISTO PARA EMPEZAR" : "READY TO BEGIN"}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">
            {lang === "es" ? "Cree una escapada de Costa Rica que sea realmente suya" : "Create a Costa Rica escape that is truly yours"}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#E8EFE9]/80">
            {lang === "es"
              ? "Hable con nuestros especialistas para diseñar una experiencia privada, mejor adaptada a su estilo de viaje y a la quietud que busca."
              : "Speak with our specialists to design a private escape that matches your travel style, pace, and the sense of calm you’re looking for."}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C89B3C] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#06352A] transition-all duration-300 hover:scale-[1.02]"
            >
              {lang === "es" ? "EXPLORAR PROPIEDADES" : "EXPLORE OUR PROPERTIES"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#C89B3C]/40 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#FAF8F3] transition-all duration-300 hover:border-[#F7F5F1] hover:text-[#C89B3C]"
            >
              {lang === "es" ? "CONTACTAR" : "CONTACT US"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
