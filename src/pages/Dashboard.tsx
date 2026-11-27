import React, { useCallback, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCards from '../components/StatCards';
import ChartsPanel from '../components/ChartsPanel';
import PropertyGrid from '../components/PropertyGrid';
import CrmPanel from '../components/CrmPanel';
import AiInsights from '../components/AiInsights';

const Dashboard: React.FC = () => {
  const [active, setActive] = useState('vue');
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 140]);
  const heroOpacity = useTransform(scrollY, [0, 380], [1, 0.35]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 1.08]);

  const onNavigate = useCallback((id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0A120E] text-[#E8E4DC] overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,_#4A90E218,_transparent_50%),radial-gradient(ellipse_at_80%_20%,_#D2B48C12,_transparent_45%),radial-gradient(ellipse_at_50%_100%,_#355E3B22,_transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")',
          }}
        />
      </div>

      <Header active={active} onNavigate={onNavigate} />

      <main className="relative">
        <section id="vue" className="relative min-h-[88vh] sm:min-h-[92vh] flex items-end pb-10 sm:pb-16">
          <motion.div style={{ y: heroY, scale: heroScale, opacity: heroOpacity }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80"
              alt="Skyline de Dubaï"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A120E]/55 via-[#0A120E]/45 to-[#0A120E]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A120E]/80 via-transparent to-[#0A120E]/40" />
          </motion.div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D2B48C] mb-4"
              >
                <span className="h-px w-8 bg-[#D2B48C]" />
                Plateforme SaaS · Agence immobilière
              </motion.p>

              <h1 className="font-display text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-6xl text-white">
                Nexus Estate
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#4A90E2] via-[#D2B48C] to-[#355E3B]">
                  Dubaï, orchestré.
                </span>
              </h1>

              <p className="mt-5 sm:mt-6 text-sm sm:text-base text-[#B8B2A8] max-w-xl leading-relaxed">
                Catalogue, CRM, mandats, automatisations et IA — un cockpit immersif pour
                piloter votre agence sur le marché le plus exigeant du Golfe.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigate('biens')}
                  className="rounded-full bg-[#4A90E2] hover:bg-[#3A7BC8] text-white px-6 py-3 text-sm font-medium transition-colors"
                >
                  Explorer le catalogue
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigate('crm')}
                  className="rounded-full border border-white/20 hover:border-[#D2B48C] text-[#E8E4DC] px-6 py-3 text-sm transition-colors backdrop-blur-sm"
                >
                  Ouvrir le CRM
                </motion.button>
              </div>
            </motion.div>

            <div className="mt-10 sm:mt-14">
              <StatCards />
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 space-y-10 sm:space-y-14">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="mb-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7D7D]">Reporting</p>
              <h2 className="font-display text-2xl sm:text-3xl text-white mt-1">
                Tableau de bord temps réel
              </h2>
            </div>
            <ChartsPanel />
          </motion.div>

          <div id="biens">
            <PropertyGrid />
          </div>

          <div id="crm">
            <div className="mb-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7D7D]">Relations clients</p>
              <h2 className="font-display text-2xl sm:text-3xl text-white mt-1">
                CRM & agenda agents
              </h2>
            </div>
            <CrmPanel />
          </div>

          <div id="ia" className="pb-4">
            <AiInsights />
          </div>

          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=80"
              alt="Intérieur luxe Dubaï"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0A120E]/78" />
            <div className="relative px-5 sm:px-10 py-12 sm:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-lg">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D2B48C]">Partenariat long terme</p>
                <h2 className="font-display text-2xl sm:text-3xl text-white mt-2">
                  Développement, maintenance & évolution continue
                </h2>
                <p className="mt-3 text-sm text-[#B8B2A8] leading-relaxed">
                  Multi-tenant, JWT/OAuth2, API portails, WhatsApp, paiements et workflows —
                  une stack prête pour scaler votre agence à Dubaï.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['React', 'NestJS', 'PostgreSQL', 'OpenAI', 'Docker'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full border border-white/15 text-xs text-[#E8E4DC] bg-white/5 backdrop-blur-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.section>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
