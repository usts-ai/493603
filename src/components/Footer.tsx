import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'X', href: '#' },
  { label: 'WhatsApp', href: '#' },
];

const cols = [
  {
    title: 'Plateforme',
    links: ['Catalogue biens', 'CRM & pipeline', 'Automatisations', 'Assistant IA'],
  },
  {
    title: 'Agence',
    links: ['Espace agents', 'Agenda visites', 'Reporting', 'Multi-tenant'],
  },
  {
    title: 'Légal',
    links: ['Mentions légales', 'Confidentialité', 'CGU', 'Sécurité données'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#0F1A14] text-[#E8E4DC]">
      <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(ellipse_at_top,_#4A90E233,_transparent_55%)]" />
      <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#D2B48C]/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl text-white">
              Nexus <span className="text-[#D2B48C]">Estate</span>
            </p>
            <p className="mt-3 text-sm text-[#7D7D7D] max-w-sm leading-relaxed">
              La plateforme SaaS qui propulse les agences immobilières de Dubaï :
              catalogue, CRM, automatisations et intelligence artificielle.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="px-4 py-2 rounded-full border border-white/10 text-xs tracking-wide text-[#D2B48C] hover:border-[#4A90E2] hover:text-white hover:bg-[#4A90E2]/20 transition-colors"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm text-white mb-4 tracking-wide">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#vue"
                      className="group inline-flex items-center gap-2 text-sm text-[#7D7D7D] hover:text-[#4A90E2] transition-colors"
                    >
                      <span className="h-px w-0 bg-[#4A90E2] group-hover:w-3 transition-all duration-300" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7D7D7D]">
          <p>© 2026 Nexus Estate · Dubaï · Tous droits réservés</p>
          <p className="text-[#D2B48C]/80">AED · USD · EUR · AR · EN · FR</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
