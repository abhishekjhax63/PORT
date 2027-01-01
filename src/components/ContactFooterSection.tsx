import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { AmityLogo } from './BrandLogo';

interface ContactFooterSectionProps {
  onOpenCv: () => void;
}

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
      <section className="py-24 md:py-32 bg-white border-t border-black/8">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 text-center">
          <div className="mx-auto w-20 h-20 rounded-full overflow-hidden border border-black/10 bg-zinc-100 mb-6 shadow-xs">
            <img
              src={PROFILE.portraitUrl}
              alt="Abhishek Kumar"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#0B0B0C] leading-[1.04] text-balance">
            Have something to build?
            <br />
            <span className="text-zinc-400">Let&apos;s make it real.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-600 max-w-xl mx-auto">
            Open to hackathon teams, internships, freelance web builds, campus collaborations, and ambassador partnerships from Patna or remote.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => copyText('primary-email-cta', PROFILE.primaryEmail)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B0B0C] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedField === 'primary-email-cta' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Email Copied
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  Copy Email
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-black/15 bg-white text-[#0B0B0C] text-sm font-medium hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-4 h-4" />
              View CV / Resume
            </button>
          </div>

          {/* Instant-Copy Contact Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
            <button
              type="button"
              onClick={() => copyText('email1', PROFILE.primaryEmail)}
              className="group p-4 rounded-xl border border-black/10 bg-[#FAFAFA] hover:border-black/30 transition-colors cursor-pointer flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                  <Mail className="w-3 h-3" />
                  Primary Email
                </div>
                <div className="text-xs font-mono font-medium text-[#0B0B0C] mt-1 truncate">
                  {PROFILE.primaryEmail}
                </div>
              </div>
              {copiedField === 'email1' ? (
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#0B0B0C] shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copyText('email2', PROFILE.secondaryEmail)}
              className="group p-4 rounded-xl border border-black/10 bg-[#FAFAFA] hover:border-black/30 transition-colors cursor-pointer flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                  <Mail className="w-3 h-3" />
                  Resume Email
                </div>
                <div className="text-xs font-mono font-medium text-[#0B0B0C] mt-1 truncate">
                  {PROFILE.secondaryEmail}
                </div>
              </div>
              {copiedField === 'email2' ? (
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#0B0B0C] shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => copyText('phone', PROFILE.phone)}
              className="group p-4 rounded-xl border border-black/10 bg-[#FAFAFA] hover:border-black/30 transition-colors cursor-pointer flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                  <Phone className="w-3 h-3" />
                  Phone
                </div>
                <div className="text-xs font-mono font-medium text-[#0B0B0C] mt-1 tabular-nums truncate">
                  {PROFILE.phone}
                </div>
              </div>
              {copiedField === 'phone' ? (
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#0B0B0C] shrink-0" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Full-Bleed Obsidian Dark Footer (#0B0B0C) */}
      <footer className="bg-[#0B0B0C] text-white pt-16 sm:pt-20 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
            {/* Left Identity */}
            <div className="md:col-span-5 space-y-3">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {PROFILE.primaryEmail}
              </div>
              <div className="flex items-center gap-2.5 text-sm text-zinc-400 leading-relaxed max-w-sm">
                <div className="bg-white rounded-lg p-1 shrink-0">
                  <AmityLogo variant="inline" className="w-6 h-6" />
                </div>
                <span>Patna, Bihar, India · B.Tech CSE (Core), Amity University Patna (2026–2030).</span>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-zinc-300">
                <a
                  href={PROFILE.formshalaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-1 underline underline-offset-4 decoration-white/30"
                >
                  formshala.in <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-1 underline underline-offset-4 decoration-white/30"
                >
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-1 underline underline-offset-4 decoration-white/30"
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

        {/* Iconic Massive Edge-to-Edge Wordmark */}
        <div className="w-full overflow-hidden select-none pt-2 pb-4 px-2 sm:px-4">
          <div
            className="font-display font-extrabold tracking-[-0.045em] text-white text-center leading-[0.82] whitespace-nowrap w-full"
            style={{ fontSize: 'clamp(2.6rem, 11.4vw, 10.6rem)' }}
          >
            ABHISHEK KUMAR
          </div>
        </div>
      </footer>
    </div>
  );
};
