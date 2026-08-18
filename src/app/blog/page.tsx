"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import { BLOG_POSTS } from "@/data/mockData";
import { useLanguage } from "@/context/LanguageContext";

const categories = ["All", "Travel Guide", "Destinations", "Experiences", "Luxury Travel", "Sustainability", "Tips"];

export default function BlogPage() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    setVisibleCount(6);
  }, [activeCategory]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-24 text-[#1E1E1E]">
      <section className="relative overflow-hidden border-b border-[#C89B3C]/10 bg-[#F7F5F1]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=90"
            alt="Cinematic Costa Rica rainforest and coastline"
            className="blog-hero-image h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,53,42,0.8),rgba(11,77,59,0.64),rgba(6,53,42,0.78))]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/35 bg-[#06352A]/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F7F5F1]">
              <BookOpen className="h-3.5 w-3.5 text-[#C89B3C]" />
              {lang === "es" ? "EL DIARIO TICOTICO" : "THE TICOTICO JOURNAL"}
            </div>
            <h1 className="font-serif text-5xl font-bold tracking-[-0.04em] text-[#FAF8F3] md:text-7xl">
              {lang === "es" ? "Historias de Costa Rica" : "Stories From Costa Rica"}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#E8EFE9]/90 md:text-lg">
              {lang === "es"
                ? "Inspiración de viajes, destinos ocultos, experiencias inolvidables y perspectivas locales de TicoTico."
                : "Travel inspiration, hidden destinations, unforgettable experiences, and local insights from TicoTico."}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#C89B3C] bg-[#06352A] text-[#FAF8F3] shadow-lg shadow-[#C89B3C]/10"
                    : "border-[#C89B3C]/20 bg-[#FFFFFF] text-[#0B4D3B] hover:border-[#C89B3C] hover:text-[#0B4D3B]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#C89B3C]/20 bg-[#FFFFFF] px-4 py-2 text-xs text-[#5F6368] shadow-sm">
            <Search className="h-4 w-4 text-[#0B4D3B]" />
            <span>
              {filteredPosts.length} {lang === "es" ? "artículos" : "articles"}
            </span>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {visiblePosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="group overflow-hidden rounded-[28px] border border-[#C89B3C]/10 bg-[#FFFFFF] shadow-[0_26px_70px_rgba(11,77,59,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_80px_rgba(11,77,59,0.07)]"
            >
              <Link href={lang === "es" ? `/es/blog/${post.slug}` : `/blog/${post.slug}`} className="block relative h-72 overflow-hidden">
                <img
                  src={post.image}
                  alt={lang === "es" && post.titleEs ? post.titleEs : post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-full border border-[#C89B3C]/30 bg-[#06352A]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F5F1] backdrop-blur-sm">
                  {post.category}
                </div>
              </Link>

              <div className="flex flex-col justify-between p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#5F6368]">
                    <span>{post.date}</span>
                    <span className="text-[#C89B3C]">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#C89B3C]" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={lang === "es" ? `/es/blog/${post.slug}` : `/blog/${post.slug}`}>
                    <h2 className="font-serif text-2xl font-semibold leading-tight text-[#06352A] transition-colors duration-300 group-hover:text-[#0B4D3B]">
                      {lang === "es" && post.titleEs ? post.titleEs : post.title}
                    </h2>
                  </Link>

                  <p className="text-sm leading-relaxed text-[#5F6368]">
                    {lang === "es" && post.excerptEs ? post.excerptEs : post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C89B3C]/12 pt-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="h-10 w-10 rounded-full object-cover border border-[#C89B3C]/30"
                    />
                    <div>
                      <div className="text-[11px] font-semibold text-[#06352A]">{post.author.name}</div>
                      <div className="text-[10px] uppercase tracking-[0.14em] text-[#5F6368]">{post.author.role}</div>
                    </div>
                  </div>

                  <Link
                    href={lang === "es" ? `/es/blog/${post.slug}` : `/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0B4D3B] transition-colors duration-300 hover:text-[#C89B3C]"
                  >
                    {lang === "es" ? "Leer artículo" : "Read Article"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => Math.min(count + 4, filteredPosts.length))}
              className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C] bg-[#06352A] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.26em] text-[#FAF8F3] transition-all duration-300 hover:scale-[1.02]"
            >
              {lang === "es" ? "Cargar más artículos" : "LOAD MORE ARTICLES"}
              <ArrowRight className="h-4 w-4 text-[#C89B3C]" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
