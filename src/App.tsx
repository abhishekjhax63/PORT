import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowDownRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import { RollingHeroWord } from './components/RollingHeroWord';
import { BlackPixelPortrait } from './components/BlackPixelPortrait';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { JourneySection } from './components/JourneySection';
import { ToolkitOrbit } from './components/ToolkitOrbit';
import { ImpactMapSection } from './components/ImpactMapSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { CvModal } from './components/CvModal';
import { AmityLogo } from './components/BrandLogo';
import { KineticName } from './components/KineticName';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 32,
    restDelta: 0.001,
  });

  const navLinks = [
    { href: '#work', label: 'Work' },
    { href: '#journey', label: 'Journey' },
    { href: '#toolkit', label: 'Toolkit' },
    { href: '#impact', label: 'Impact' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div id="top" className="min-h-screen bg-[#F7F7F5] text-[#0B0B0C]">
      {/* Clean 3-Zone Top Navigation Bar with Kinetic Name Brand */}
      <header className="sticky top-0 z-40 bg-[#F7F7F5]/92 backdrop-blur-md border-b border-black/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single kinetic wordmark */}
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B0B0C] whitespace-nowrap shrink-0"
          >
            <KineticName text="Abhishek Kumar" variant="nav" />
          </a>

          {/* Zone 2: Clean single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0B0B0C] transition-colors whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#0B0B0C] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary 3D Tactile Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="btn-3d-dark hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              View CV
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="btn-3d-light md:hidden p-2 rounded-lg text-[#0B0B0C] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="md:hidden border-t border-black/8 bg-white px-5 py-4 space-y-2 shadow-sm"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm font-medium text-zinc-800 border-b border-black/5"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCvOpen(true);
                }}
                className="btn-3d-dark w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                View CV / Resume
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ultra-thin Kinetic Scroll Progress Rail */}
        <div className="relative h-[2.5px] w-full bg-black/[0.05] overflow-hidden">
          <motion.div
            aria-hidden="true"
            className="h-full w-full bg-gradient-to-r from-[#0B0B0C] via-zinc-500 to-[#0B0B0C] origin-left"
            style={{ scaleX: smoothProgress }}
          />
        </div>
      </header>

      <main>
        {/* SECTION 1: SINGLE-FRAME DESKTOP HERO STAGE — ZERO BOTTOM CLIPPING */}
        <section className="relative lg:min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-[#F7F7F5] editorial-dot-bg overflow-x-clip">
          {/* Subtle Ambient Drifting Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-white/70 blur-3xl ambient-aura"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 right-0 w-[380px] h-[380px] rounded-full bg-zinc-200/35 blur-3xl ambient-aura-slow"
          />

          <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-10 pt-3 sm:pt-4 pb-3 sm:pb-4 flex-1 flex flex-col justify-center">
            {/* Upper Editorial Profile Strip with Balanced Amity University Logo */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-[13px] font-medium text-zinc-600 mb-1.5"
            >
              <AmityLogo variant="inline" className="w-7 h-7" />
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                <span className="text-[#0B0B0C] font-semibold">B.Tech CSE (Core)</span>
                <span aria-hidden="true" className="text-zinc-300">·</span>
                <span>Amity University Patna</span>
                <span aria-hidden="true" className="text-zinc-300">·</span>
                <span>Patna, Bihar</span>
              </div>
            </motion.div>

            {/* Rolling Bold Display Word */}
            <div className="text-center">
              <RollingHeroWord />
            </div>

            {/* 3-Column Balanced Hero Stage sized to fit inside one frame */}
            <div className="mt-2 sm:mt-3 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center">
              {/* Left Intro & 3D Tactile Actions */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.52, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-3 order-2 lg:order-1 text-center lg:text-left"
              >
                <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed max-w-xs mx-auto lg:mx-0">
                  I build live web products, AI prototypes, and campus tech communities.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                  <a
                    href="#work"
                    className="btn-3d-dark inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Explore Work
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setCvOpen(true)}
                    className="btn-3d-light inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    View CV
                  </button>
                </div>
              </motion.div>

              {/* Center High-Detail Transparent Halftone Portrait (cursor pixel-push intact) */}
              <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
                <BlackPixelPortrait />
              </div>

              {/* Right Aligned Editorial Metrics */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.52, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-3 order-3 flex lg:flex-col items-center lg:items-end justify-center gap-7 sm:gap-10 lg:gap-5 border-t lg:border-t-0 border-black/8 pt-5 lg:pt-0"
              >
                {PROFILE.heroMetrics.map((metric) => (
                  <div key={metric.label} className="text-center lg:text-right">
                    <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0C] leading-none tabular-nums">
                      {metric.value}
                    </div>
                    <div className="text-xs text-zinc-500 mt-1 whitespace-nowrap">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Crisp Marquee Ticker Anchored at Bottom Edge of Single Hero Frame */}
          <div className="relative z-10 border-t border-b border-black/8 bg-white py-2.5 overflow-hidden select-none">
            <div className="flex w-max animate-marquee whitespace-nowrap text-xs font-medium text-zinc-600 gap-10">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-10 pr-10">
                  <span>Formshala · 30K+ Monthly Clicks</span>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>4× Hackathon Winner</span>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>AWS Student Builder Group · 130+ Attendees</span>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>50M+ Content Views</span>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>Quad AI · 8th Rank (95% Score)</span>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>Amity University Patna</span>
                  <span aria-hidden="true" className="text-zinc-300">·</span>
                  <span>11 Live Shipped URLs</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: REDESIGNED BENTO 3D PROJECT SHOWCASE (ALL 13 STANDALONE CARDS) */}
        <ProjectsShowcase />

        {/* SECTION 3: JOURNEY WITH AMITY UNIVERSITY LOGO */}
        <JourneySection />

        {/* SECTION 4: TOOLKIT ORBIT WITH REAL TECH LOGOS */}
        <ToolkitOrbit />

        {/* SECTION 5: COMMUNITY & IMPACT MAP */}
        <ImpactMapSection />

        {/* SECTION 6: CONTACT & OBSIDIAN DARK FOOTER (#0B0B0C) */}
        <ContactFooterSection onOpenCv={() => setCvOpen(true)} />
      </main>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
