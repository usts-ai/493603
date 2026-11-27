import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { properties } from '../data/mockData';

const filters = ['Tous', 'Mandat exclusif', 'En visite', 'Offre reçue', 'Nouveau'];

const badgeColor = (statut: string) => {
  if (statut === 'Mandat exclusif') return 'bg-[#4A90E2]/90';
  if (statut === 'En visite') return 'bg-[#D2B48C]/90 text-[#0F1A14]';
  if (statut === 'Offre reçue') return 'bg-[#355E3B]/90';
  return 'bg-[#7D7D7D]/90';
};

const PropertyGrid: React.FC = () => {
  const [filter, setFilter] = useState('Tous');
  const filtered =
    filter === 'Tous' ? properties : properties.filter((p) => p.statut === filter);

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7D7D]">Catalogue</p>
          <h2 className="font-display text-2xl sm:text-3xl text-white mt-1">Biens premium Dubaï</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                filter === f
                  ? 'bg-[#4A90E2] text-white shadow-lg shadow-[#4A90E2]/25'
                  : 'bg-white/5 text-[#D2B48C] hover:bg-white/10 border border-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F1A14]/70"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.titre}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A14] via-transparent to-transparent" />
                <span className={`absolute top-3 left-3 text-[10px] uppercase tracking-wider text-white px-2.5 py-1 rounded-full ${badgeColor(p.statut)}`}>
                  {p.statut}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs text-[#D2B48C]">{p.quartier}</p>
                <h3 className="font-display text-lg text-white mt-1">{p.titre}</h3>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="text-[#4A90E2] font-medium text-sm sm:text-base">{p.prix}</p>
                  <p className="text-[11px] text-[#7D7D7D]">
                    {p.chambres} ch. · {p.surface}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  className="mt-4 w-full rounded-xl border border-white/10 py-2.5 text-sm text-[#E8E4DC] hover:bg-[#4A90E2] hover:border-[#4A90E2] transition-colors"
                >
                  Voir la fiche
                </motion.button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default PropertyGrid;
