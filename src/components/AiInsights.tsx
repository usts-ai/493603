import React from 'react';
import { motion } from 'framer-motion';
import { aiInsights } from '../data/mockData';

const AiInsights: React.FC = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#4A90E2]/25 bg-gradient-to-br from-[#0F1A14] via-[#132820] to-[#1a2f45] p-5 sm:p-8">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#4A90E2]/15 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#D2B48C]/10 blur-[60px] rounded-full pointer-events-none" />

      <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#4A90E2]">Intelligence artificielle</p>
          <h2 className="font-display text-2xl sm:text-3xl text-white mt-2">
            Assistant Nexus IA
          </h2>
          <p className="mt-2 text-sm text-[#7D7D7D] max-w-lg">
            Recommandations de biens, qualification de leads et automatisation des relances —
            en temps réel pour votre agence.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          className="self-start rounded-full bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white text-sm px-5 py-2.5 shadow-lg shadow-[#4A90E2]/20"
        >
          Lancer une analyse
        </motion.button>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4A90E2] opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4A90E2]" />
              </span>
              <p className="text-xs uppercase tracking-wider text-[#D2B48C]">{item.titre}</p>
            </div>
            <p className="text-sm text-[#E8E4DC] leading-relaxed">{item.texte}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AiInsights;
