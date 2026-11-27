import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/mockData';

const tones: Record<string, string> = {
  blue: 'from-[#4A90E2]/25 to-transparent border-[#4A90E2]/30',
  sand: 'from-[#D2B48C]/30 to-transparent border-[#D2B48C]/40',
  green: 'from-[#355E3B]/35 to-transparent border-[#355E3B]/40',
  gray: 'from-[#7D7D7D]/25 to-transparent border-[#7D7D7D]/35',
};

const StatCards: React.FC = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6, scale: 1.02 }}
          className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${tones[stat.tone]} bg-[#0F1A14]/60 backdrop-blur-md p-4 sm:p-5 cursor-default`}
        >
          <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-white/5 blur-2xl" />
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#7D7D7D]">
            {stat.label}
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl text-white leading-none">
            {stat.value}
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#355E3B] bg-[#355E3B]/15 rounded-full px-2.5 py-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#66BB6A]" />
            {stat.delta} ce mois
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default StatCards;
