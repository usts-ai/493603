import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { leads, agenda } from '../data/mockData';

const CrmPanel: React.FC = () => {
  const [selected, setSelected] = useState(leads[0].id);
  const active = leads.find((l) => l.id === selected) || leads[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-3 rounded-2xl border border-white/10 bg-[#0F1A14]/55 backdrop-blur-md p-4 sm:p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7D7D]">CRM</p>
            <h3 className="font-display text-xl text-white mt-1">Pipeline leads</h3>
          </div>
          <span className="text-xs text-[#D2B48C] hidden sm:inline">Score IA en direct</span>
        </div>

        <div className="space-y-2.5">
          {leads.map((lead, i) => (
            <motion.button
              key={lead.id}
              type="button"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(lead.id)}
              className={`w-full text-left rounded-xl border p-3 sm:p-4 transition-all ${
                selected === lead.id
                  ? 'border-[#4A90E2] bg-[#4A90E2]/15'
                  : 'border-white/5 bg-white/[0.03] hover:border-white/15'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-white text-sm font-medium">{lead.nom}</p>
                  <p className="text-xs text-[#7D7D7D] mt-0.5">
                    {lead.type} · {lead.budget}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-[#355E3B]/30 text-[#D2B48C]">
                    {lead.etape}
                  </span>
                  <div className="flex items-center gap-2 min-w-[72px]">
                    <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lead.score}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#4A90E2] to-[#D2B48C]"
                      />
                    </div>
                    <span className="text-xs text-white tabular-nums">{lead.score}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 rounded-xl border border-[#D2B48C]/25 bg-[#D2B48C]/10 p-4"
          >
            <p className="text-xs text-[#D2B48C] uppercase tracking-wider">Contact sélectionné</p>
            <p className="text-white mt-1 text-sm">
              {active.nom} — prochaine action suggérée : relance personnalisée et matching de 2 biens Marina.
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#0F1A14]/55 backdrop-blur-md p-4 sm:p-6"
      >
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7D7D]">Agenda</p>
        <h3 className="font-display text-xl text-white mt-1 mb-5">Visites & rendez-vous</h3>
        <div className="space-y-3">
          {agenda.map((item, i) => (
            <motion.div
              key={item.heure}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ x: 4 }}
              className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-3 hover:border-[#4A90E2]/40 transition-colors"
            >
              <div className="flex flex-col items-center justify-center min-w-[52px]">
                <span className="font-display text-[#4A90E2] text-sm">{item.heure}</span>
                <span className="mt-1 h-full w-px bg-gradient-to-b from-[#4A90E2] to-transparent" />
              </div>
              <div>
                <p className="text-sm text-white">{item.titre}</p>
                <p className="text-xs text-[#7D7D7D] mt-1">{item.agent}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default CrmPanel;
