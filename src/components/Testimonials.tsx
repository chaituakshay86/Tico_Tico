"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Testimonials() {
  const { lang, t } = useLanguage();

  const reviews = [
    {
      name: "Victoria & Jonathan Sterling",
      location: "New York, USA",
      villa: "Villa Pacifica Estate",
      rating: 5,
      comment:
        "TicoTico arranged our 20th anniversary at Villa Pacifica. Having a private helipad directly to the estate and our chef preparing fresh Pacific yellowfin sashimi every evening was beyond expectations.",
      commentEs:
        "TicoTico organizó nuestro 20º aniversario en Villa Pacífico. Contar con helipuerto privado en la finca y chef personal preparando sashimi fresco superó todas nuestras expectativas.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Marcus Vance",
      location: "London, UK",
      villa: "Casa Horizon Rainforest Sanctuary",
      rating: 5,
      comment:
        "Staying inside the Manuel Antonio canopy while enjoying 5-star hotel luxury was surreal. Waking up to howler monkeys from our infinity pool is a memory my family will cherish forever.",
      commentEs:
        "Hospedarse en el dosel de Manuel Antonio mientras se disfruta de un lujo de 5 estrellas fue surrealista. Despertar con monos aulladores desde nuestra piscina es un recuerdo inolvidable.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Sophia Chen",
      location: "San Francisco, USA",
      villa: "Arenal Volcano Eco Estate",
      rating: 5,
      comment:
        "The natural geothermal hot springs on the estate grounds provided pure tranquility. The concierge team took care of every single excursion, private jet transfer, and spa session effortlessly.",
      commentEs:
        "Las aguas termales naturales en la finca brindaron pura tranquilidad. El equipo de concierge se encargó de cada excursión, vuelo y sesión de spa sin esfuerzo.",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    },
  ];

  return (
    <section className="py-28 bg-[#FFFFFF] text-[#0A241C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <span className="text-xs uppercase tracking-widest text-[#C89B3C] font-semibold">
            {t("testimonials.badge")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0A241C]">
            {t("testimonials.title")}
          </h2>
          <p className="text-sm text-[#4A6359] leading-relaxed">
            {t("testimonials.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-[#FAF8F3] p-8 rounded-[20px] border border-[#C89B3C]/20 hover:border-[#0B4D3B]/40 transition-all flex flex-col justify-between space-y-6 shadow-lg hover:shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex gap-1 text-[#C89B3C]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C89B3C]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#C89B3C]/40" />
                </div>
                <p className="text-xs text-[#4A6359] leading-relaxed italic font-light">
                  "{lang === "es" && review.commentEs ? review.commentEs : review.comment}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-[#0B4D3B]/10">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#C89B3C]/40"
                />
                <div>
                  <h4 className="font-serif text-base font-bold text-[#0A241C]">{review.name}</h4>
                  <p className="text-[11px] text-[#0B4D3B] font-medium">{review.villa} • {review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
