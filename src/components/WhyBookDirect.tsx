"use client";

import { Sparkles, Shield, Anchor, HeartHandshake, Coffee } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyBookDirect() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Shield,
      title: t("why.benefit1.title"),
      description: t("why.benefit1.desc"),
    },
    {
      icon: Anchor,
      title: t("why.benefit2.title"),
      description: t("why.benefit2.desc"),
    },
    {
      icon: HeartHandshake,
      title: t("why.benefit3.title"),
      description: t("why.benefit3.desc"),
    },
    {
      icon: Coffee,
      title: t("why.benefit4.title"),
      description: t("why.benefit4.desc"),
    },
  ];

  return (
    <section className="py-24 bg-[#F7F5F1] text-[#0A241C] relative overflow-hidden border-t border-b border-[#0B4D3B]/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8EFE9] border border-[#0B4D3B]/20 text-xs uppercase tracking-widest text-[#0B4D3B] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" /> {t("why.badge")}
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0A241C]">
            {t("why.title")}
          </h2>
          <p className="text-sm text-[#4A6359] leading-relaxed">
            {t("why.subtitle")}
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#FFFFFF] p-8 rounded-[20px] border border-[#C89B3C]/20 hover:border-[#0B4D3B]/40 transition-all duration-300 flex flex-col justify-between group space-y-4 shadow-md hover:shadow-xl hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8EFE9] border border-[#0B4D3B]/20 flex items-center justify-center text-[#0B4D3B] group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#0B4D3B]" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0A241C] group-hover:text-[#0B4D3B] transition-colors leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-[#4A6359] leading-relaxed font-light">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
