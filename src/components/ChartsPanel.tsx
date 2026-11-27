import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { revenueData, pipelineData } from '../data/mockData';

const tooltipStyle = {
  background: '#0F1A14',
  border: '1px solid rgba(74,144,226,0.35)',
  borderRadius: 12,
  color: '#E8E4DC',
  fontSize: 12,
};

const ChartsPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-3 rounded-2xl border border-white/10 bg-[#0F1A14]/55 backdrop-blur-md p-4 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7D7D]">Performance</p>
            <h3 className="font-display text-xl text-white mt-1">Volume mensuel (M AED)</h3>
          </div>
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-[#4A90E2]">
              <span className="h-2 w-2 rounded-full bg-[#4A90E2]" /> Ventes
            </span>
            <span className="flex items-center gap-1.5 text-[#D2B48C]">
              <span className="h-2 w-2 rounded-full bg-[#D2B48C]" /> Locations
            </span>
          </div>
        </div>
        <div className="h-56 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="gVentes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A90E2" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#4A90E2" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gLoc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D2B48C" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#D2B48C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(125,125,125,0.15)" vertical={false} />
              <XAxis dataKey="mois" stroke="#7D7D7D" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#7D7D7D" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="ventes" stroke="#4A90E2" fill="url(#gVentes)" strokeWidth={2.5} />
              <Area type="monotone" dataKey="locations" stroke="#D2B48C" fill="url(#gLoc)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#0F1A14]/55 backdrop-blur-md p-4 sm:p-6"
      >
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7D7D]">CRM</p>
        <h3 className="font-display text-xl text-white mt-1 mb-4">Pipeline commercial</h3>
        <div className="h-56 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pipelineData} barSize={22}>
              <CartesianGrid stroke="rgba(125,125,125,0.15)" vertical={false} />
              <XAxis dataKey="etape" stroke="#7D7D7D" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#7D7D7D" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="valeur" fill="#355E3B" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default ChartsPanel;
