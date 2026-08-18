"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, Share2, ArrowRight, Bookmark } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";

export default function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const { lang } = useLanguage();
  const slug = resolvedParams.slug;

  const post: BlogPost | undefined = BLOG_POSTS.find(
    (p) => p.slug === slug || p.id === slug
  );

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== slug && p.id !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pt-32 pb-24 text-[#1E1E1E]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h1 className="font-serif text-4xl font-bold text-[#06352A]">
            {lang === "es" ? "Artículo no encontrado" : "Article Not Found"}
          </h1>
          <p className="mt-4 text-[#5F6368]">
            {lang === "es"
              ? "El artículo que buscas no está disponible o ha sido movido."
              : "The article you are looking for is not available or has been moved."}
          </p>
          <Link
            href="/blog"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#06352A] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FAF8F3] hover:bg-[#0B4D3B]"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === "es" ? "Volver al Diario" : "Back to Journal"}
          </Link>
        </div>
      </div>
    );
  }

  const isEs = lang === "es";
  const title = isEs && post.titleEs ? post.titleEs : post.title;
  const excerpt = isEs && post.excerptEs ? post.excerptEs : post.excerpt;

  return (
    <article className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      {/* Top Header & Breadcrumb */}
      <div className="border-b border-[#C89B3C]/15 bg-[#F7F5F1] py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 text-xs text-[#5F6368]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-[#0B4D3B] transition-colors hover:text-[#C89B3C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isEs ? "Volver a Historias" : "Back to Stories"}
          </Link>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em]">
            <span className="rounded-full bg-[#06352A]/10 px-3 py-1 font-semibold text-[#06352A]">
              {post.category}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative mx-auto max-w-5xl px-6 pt-12 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#C89B3C]">
            <span className="flex items-center gap-1.5 text-[#5F6368]">
              <Calendar className="h-3.5 w-3.5 text-[#C89B3C]" />
              {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5 text-[#5F6368]">
              <Clock className="h-3.5 w-3.5 text-[#C89B3C]" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#06352A] md:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[#5F6368] md:text-xl">
            {excerpt}
          </p>

          {/* Author bar */}
          <div className="mt-8 flex items-center justify-between border-y border-[#C89B3C]/15 py-4">
            <div className="flex items-center gap-4">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-12 w-12 rounded-full border border-[#C89B3C]/40 object-cover"
              />
              <div>
                <div className="text-sm font-bold text-[#06352A]">{post.author.name}</div>
                <div className="text-xs uppercase tracking-[0.14em] text-[#C89B3C]">{post.author.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-full border border-[#C89B3C]/30 bg-white p-2.5 text-[#06352A] transition-all hover:bg-[#06352A] hover:text-white"
                title="Share"
              >
                <Share2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-full border border-[#C89B3C]/30 bg-white p-2.5 text-[#06352A] transition-all hover:bg-[#06352A] hover:text-white"
                title="Bookmark"
              >
                <Bookmark className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Main Feature Image */}
      <div className="mx-auto max-w-5xl px-6 py-6">
        <div className="relative overflow-hidden rounded-[24px] border border-[#C89B3C]/20 shadow-2xl">
          <img
            src={post.image}
            alt={title}
            className="max-h-[540px] w-full object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="prose prose-lg max-w-none text-[#1E1E1E]">
          <div className="space-y-6 text-base leading-relaxed text-[#333333] md:text-lg">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:text-[#06352A]">
              {isEs
                ? "Costa Rica se ha consolidado como el destino predilecto para los viajeros que buscan la combinación perfecta entre naturaleza indómita y elegancia sin esfuerzo. Cada rincón del país ofrece una oportunidad única para desconectar del ritmo cotidiano y sumergirse en la belleza autóctona."
                : "Costa Rica has firmly established itself as the preferred destination for discerning travelers seeking the perfect harmony between untamed nature and effortless elegance. Every region of this tropical paradise offers a unique invitation to unplug, restore, and experience bespoke luxury."}
            </p>

            <blockquote className="my-8 rounded-2xl border-l-4 border-[#C89B3C] bg-[#F7F5F1] p-6 font-serif text-xl italic text-[#06352A] shadow-sm">
              &ldquo;
              {isEs
                ? "El verdadero lujo no es solo el confort de una villa excepcional, sino la sensación de paz absoluta al contemplar el océano desde la selva tropical."
                : "True luxury is not merely the comfort of an exceptional private residence, but the profound sense of peace found when looking out over the ocean from the heart of the rainforest."}
              &rdquo;
            </blockquote>

            <h2 className="mt-10 font-serif text-2xl font-bold text-[#06352A] md:text-3xl">
              {isEs ? "Una Experiencia de Hospitalidad Exclusiva" : "An Exclusive Hospitality Experience"}
            </h2>

            <p>
              {isEs
                ? "Nuestras fincas y villas privadas han sido seleccionadas rigurosamente no solo por su arquitectura vanguardista, sino por su armonía con la biodiversidad local. Desde chefs privados que preparan cenas de autor con ingredientes locales frescos hasta helicópteros privados listos para trasladarlo a calas escondidas, TicoTico eleva cada aspecto de su estadía."
                : "Our private estates and villas are meticulously selected not only for their state-of-the-art architecture, but for their harmony with the surrounding biodiversity. From private chefs preparing farm-to-table culinary journeys to private helicopter transfers into secluded coves, TicoTico elevates every detail of your journey."}
            </p>

            <div className="my-10 grid gap-6 md:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#C89B3C]/20">
                <img
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
                  alt="Costa Rica luxury villa pool"
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#C89B3C]/20">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
                  alt="Rainforest canopy view"
                  className="h-64 w-full object-cover"
                />
              </div>
            </div>

            <h2 className="mt-10 font-serif text-2xl font-bold text-[#06352A] md:text-3xl">
              {isEs ? "Recomendaciones para su Próxima Escapada" : "Curated Recommendations for Your Escape"}
            </h2>

            <ul className="space-y-4 text-base">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#06352A] text-xs font-bold text-[#C89B3C]">
                  1
                </span>
                <span>
                  <strong>{isEs ? "Elija la ubicación ideal:" : "Select the ideal micro-location:"}</strong>{" "}
                  {isEs
                    ? "Península Papagayo para aguas tranquilas y golf de clase mundial, o Manuel Antonio para inmersión directa en la selva virgen."
                    : "Peninsula Papagayo for calm turquoise bays and golf, or Manuel Antonio for direct rainforest canopy immersion."}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#06352A] text-xs font-bold text-[#C89B3C]">
                  2
                </span>
                <span>
                  <strong>{isEs ? "Reserve servicios con anticipación:" : "Reserve personalized concierge services:"}</strong>{" "}
                  {isEs
                    ? "Coordine charters de yate privados, masajes al aire libre y cenas personalizadas antes de su llegada."
                    : "Arrange private yacht charters, open-air spa rituals, and bespoke chef dining prior to arrival."}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#06352A] text-xs font-bold text-[#C89B3C]">
                  3
                </span>
                <span>
                  <strong>{isEs ? "Viva el ritmo Pura Vida:" : "Embrace the Pura Vida lifestyle:"}</strong>{" "}
                  {isEs
                    ? "Permita que la naturaleza y los atardeceres dorados marquen el compás de sus días."
                    : "Allow the natural rhythm of ocean tides and golden sunsets to dictate your days."}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </main>

      {/* Related Posts */}
      <section className="mt-16 border-t border-[#C89B3C]/20 bg-[#F7F5F1] py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-[#06352A]">
              {isEs ? "Artículos Relacionados" : "Related Journal Articles"}
            </h3>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0B4D3B] hover:text-[#C89B3C]"
            >
              {isEs ? "Ver Todos" : "View All"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#C89B3C]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={rel.image}
                    alt={isEs && rel.titleEs ? rel.titleEs : rel.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C89B3C]">
                      {rel.category}
                    </span>
                    <h4 className="mt-2 font-serif text-lg font-bold text-[#06352A] group-hover:text-[#0B4D3B] line-clamp-2">
                      {isEs && rel.titleEs ? rel.titleEs : rel.title}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#5F6368]">
                    <span>{rel.readTime}</span>
                    <span className="font-semibold text-[#0B4D3B] group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
