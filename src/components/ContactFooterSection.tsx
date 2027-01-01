import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { AmityLogo } from './BrandLogo';
import { KineticName } from './KineticName';
import { MaskedLineReveal, ParallaxDepthFrame } from './ScrollReveal';

interface ContactFooterSectionProps {
  onOpenCv: () => void;
}

/**
 * Oversized, guaranteed-visible scroll-linked "ABHISHEK KUMAR" footer wordmark:
 * - Scales & glides cleanly on scroll (useScroll + useTransform)
 * - Solid white display ink with sweeping hover sheen overlay (never invisible on any GPU)
 * - Per-letter kinetic vertical flip + soft cursor spotlight halo
 * - Clamped typography fits cleanly from 320px phones up to wide desktops with zero overflow
 */
const FooterBigWordmark: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end end'],
  });

  const glideY = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.35, 0.9, 1]);

  const chars = 'ABHISHEK KUMAR'.split('');

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        setHoveredIdx(null);
        setSpot((prev) => ({ ...prev, active: false }));
      }}
      className="group relative w-full overflow-hidden select-none pt-4 pb-6 sm:pb-8 px-3 sm:px-6"
    >
      {/* Subtle interactive spotlight behind massive display typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.14), transparent 60%)`,
        }}
      />

      {/* Sweeping metallic shimmer rail along top of wordmark */}
      <div
        aria-hidden="true"
        className="relative h-px w-full bg-white/10 overflow-hidden mb-4 sm:mb-5"
      >
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-full w-full bg-gradient-to-r from-zinc-600 via-white to-zinc-600 origin-left"
        />
      </div>

      <motion.div
        style={{ y: glideY, scale: scaleX, opacity: wordOpacity }}
        className="relative z-10 w-full flex items-center justify-center will-change-transform"
      >
        <div
          className="font-display font-extrabold tracking-[-0.045em] text-center leading-[0.88] text-white whitespace-nowrap flex items-center justify-center w-full"
          style={{ fontSize: 'clamp(1.95rem, 10.6vw, 9.8rem)' }}
          aria-label="ABHISHEK KUMAR"
        >
          {chars.map((char, i) => {
            const isSpace = char === ' ';
            const isHovered = hoveredIdx === i;
            const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - i) === 1;
            return isSpace ? (
              <span key={i} className="inline-block w-[0.24em]">
                &nbsp;
              </span>
            ) : (
              <span
                key={i}
                onMouseEnter={() => setHoveredIdx(i)}
                className="relative inline-flex overflow-hidden py-[0.04em] cursor-default"
              >
                <span
                  className="inline-block text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                  style={{
                    transform: isHovered
                      ? 'translateY(-104%)'
                      : isNeighbor
                      ? 'translateY(-10%)'
                      : 'translateY(0%)',
                  }}
                >
                  {char}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-[0.04em] inline-block text-zinc-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                  style={{
                    transform: isHovered ? 'translateY(0%)' : 'translateY(108%)',
                  }}
                >
                  {char}
                </span>
              </span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({ onOpenCv }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div id="contact">
      {/* Crisp Editorial Contact CTA Stage */}
      <section className="relative py-14 md:py-20 bg-white border-t border-black/8 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-10 w-[340px] h-[340px] rounded-full bg-zinc-100 blur-3xl ambient-aura"
        />

        <div className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-8 text-center">
          <ParallaxDepthFrame offsetY={16} scaleRange={[0.94, 1]}>
            <div className="mx-auto w-20 h-20 rounded-full overflow-hidden border border-black/10 bg-zinc-100 mb-6 shadow-sm">
              <img
                src={PROFILE.portraitUrl}
                alt="Abhishek Kumar"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </ParallaxDepthFrame>

          <p className="text-xs font-medium tracking-wide text-zinc-500 mb-2">
            Work with{' '}
            <KineticName
              text="Abhishek Kumar"
              variant="cta"
              className="font-semibold text-[#0B0B0C]"
            />
          </p>

          <MaskedLineReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#0B0B0C] leading-[1.04] text-balance">
              Have something to build?
              <br />
              <span className="text-zinc-400">Let&apos;s make it real.</span>
            </h2>
          </MaskedLineReveal>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base text-zinc-600 max-w-xl mx-auto"
          >
            Open to hackathon teams, internships, freelance web builds, campus collaborations, and ambassador partnerships from Patna or remote.
          </motion.p>

          {/* 3D Tactile Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => copyText('primary-email-cta', PROFILE.primaryEmail)}
              className="btn-3d-dark inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              {copiedField === 'primary-email-cta' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Email Copied
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  Get in touch
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenCv}
              className="btn-3d-light inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-4 h-4" />
              View CV / Resume
            </button>
          </div>

          {/* Instant-Copy Tactile Contact Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3.5 text-left">
            {[
              {
                key: 'email1',
                label: 'Primary Email',
                value: PROFILE.primaryEmail,
                icon: <Mail className="w-3 h-3" />,
              },
              {
                key: 'email2',
                label: 'Resume Email',
                value: PROFILE.secondaryEmail,
                icon: <Mail className="w-3 h-3" />,
              },
              {
                key: 'phone',
                label: 'Phone',
                value: PROFILE.phone,
                icon: <Phone className="w-3 h-3" />,
                tabular: true,
              },
            ].map((item, idx) => (
              <motion.button
                key={item.key}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => copyText(item.key, item.value)}
                className="tile-3d-press group p-4 rounded-xl border border-black/12 bg-[#FAFAFA] hover:border-black/30 cursor-pointer flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                    {item.icon}
                    {item.label}
                  </div>
                  <div
                    className={`text-xs font-mono font-medium text-[#0B0B0C] mt-1 truncate ${
                      item.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
                {copiedField === item.key ? (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#0B0B0C] shrink-0" />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Bleed Obsidian Dark Footer (#0B0B0C) */}
      <footer className="bg-[#0B0B0C] text-white pt-16 sm:pt-20 overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            {/* Left Identity */}
            <div className="md:col-span-5 space-y-3 min-w-0">
              <div className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight break-all sm:break-normal">
                {PROFILE.primaryEmail}
              </div>
              <div className="flex items-center gap-2.5 text-sm text-zinc-400 leading-relaxed max-w-sm">
                <div className="bg-white rounded-lg p-1 shrink-0">
                  <AmityLogo variant="inline" className="w-6 h-6" />
                </div>
                <span>Patna, Bihar, India · B.Tech CSE (Core), Amity University Patna (2026–2030).</span>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
                <a
                  href={PROFILE.formshalaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-light-darksurface inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap"
                >
                  formshala.in <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-light-darksurface inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap"
                >
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-light-darksurface inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap"
                >
                  LinkedIn <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-medium text-zinc-500 mb-3">Sections</h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li><a href="#work" className="hover:text-white transition-colors">Work</a></li>
                <li><a href="#journey" className="hover:text-white transition-colors">Journey</a></li>
                <li><a href="#toolkit" className="hover:text-white transition-colors">Toolkit</a></li>
                <li><a href="#impact" className="hover:text-white transition-colors">Impact Map</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Live Projects */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-medium text-zinc-500 mb-3">Shipped Work</h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                {PROJECTS.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CV & Quick Jump */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-medium text-zinc-500 mb-3">Documents</h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li>
                  <button
                    type="button"
                    onClick={onOpenCv}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Interactive CV
                  </button>
                </li>
                <li>
                  <a
                    href={PROFILE.cvVisualPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Visual CV PDF
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.cvFormalPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Formal Resume PDF
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-white transition-colors">
                    Back to top ↑
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500">
            <span>© 2026 Abhishek Kumar. All projects &amp; milestones verified.</span>
            <span>Patna, Bihar · Amity University Patna</span>
          </div>
        </div>

        {/* Restored Massive Scroll-Linked Creative Footer Wordmark */}
        <FooterBigWordmark />
      </footer>
    </div>
  );
};
