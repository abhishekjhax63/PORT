import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import { JOURNEY_MILESTONES, PROFILE, PROJECTS } from '../data/portfolioData';
import { AmityLogo } from './BrandLogo';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<'summary' | 'visual' | 'formal'>('summary');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-black/10">
              <div className="flex items-center gap-3">
                <AmityLogo variant="inline" className="w-8 h-8" />
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B0B0C]">
                    Abhishek Kumar — CV &amp; Resume
                  </h3>
                  <p className="text-xs text-zinc-500">
                    B.Tech CSE (Core) · Amity University Patna · 2026–2030
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={tab === 'formal' ? PROFILE.cvFormalPdf : PROFILE.cvVisualPdf}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B0B0C] text-white text-xs font-medium hover:bg-zinc-800 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV modal"
                  className="p-2 rounded-md text-zinc-600 hover:bg-zinc-100 hover:text-[#0B0B0C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 px-5 py-2.5 bg-zinc-50 border-b border-black/8">
              {[
                { id: 'summary', label: 'Overview' },
                { id: 'visual', label: 'Visual CV PDF' },
                { id: 'formal', label: 'Formal Resume PDF' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id as 'summary' | 'visual' | 'formal')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    tab === item.id
                      ? 'bg-[#0B0B0C] text-white'
                      : 'text-zinc-600 hover:bg-white hover:text-[#0B0B0C]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto custom-scroll p-5 sm:p-7">
              {tab === 'summary' ? (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-black/8">
                    <img
                      src={PROFILE.portraitUrl}
                      alt="Abhishek Kumar"
                      className="w-16 h-16 rounded-full object-cover object-top border border-black/10 shrink-0"
                    />
                    <div className="space-y-1">
                      <h4 className="font-display text-2xl font-bold text-[#0B0B0C]">
                        {PROFILE.name}
                      </h4>
                      <p className="text-xs text-zinc-600">
                        {PROFILE.primaryEmail} · {PROFILE.secondaryEmail} · {PROFILE.phone}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {PROFILE.location} ·{' '}
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-[#0B0B0C]"
                        >
                          github.com/abhishekjhax63
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {JOURNEY_MILESTONES.map((m) => (
                      <div key={m.id} className="space-y-1.5">
                        <div className="text-[11px] font-mono text-zinc-500">
                          {m.period}
                        </div>
                        <h5 className="font-display font-bold text-base text-[#0B0B0C]">
                          {m.org} — {m.title}
                        </h5>
                        <ul className="space-y-1 text-xs text-zinc-700 leading-relaxed">
                          {m.details.map((d) => (
                            <li key={d}>· {d}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-black/8">
                    <h5 className="font-display font-bold text-base text-[#0B0B0C] mb-3">
                      All Live Shipped URLs &amp; Selected Concepts
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PROJECTS.map((p) => (
                        <a
                          key={p.id}
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-3 py-2 rounded-lg border border-black/8 hover:border-black/25 text-xs transition-colors"
                        >
                          <span className="font-medium text-[#0B0B0C] truncate">
                            {p.index}. {p.title}
                          </span>
                          <ExternalLink className="w-3 h-3 text-zinc-400 shrink-0 ml-2" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span>
                      {tab === 'visual' ? 'Visual CV Card (PDF)' : 'Formal Resume (PDF)'}
                    </span>
                    <a
                      href={tab === 'visual' ? PROFILE.cvVisualPdf : PROFILE.cvFormalPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0B0B0C] underline"
                    >
                      Open in new tab <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <iframe
                    src={tab === 'visual' ? PROFILE.cvVisualPdf : PROFILE.cvFormalPdf}
                    title={tab === 'visual' ? 'Abhishek Kumar Visual CV PDF' : 'Abhishek Kumar Formal Resume PDF'}
                    className="w-full h-[62vh] rounded-xl border border-black/10 bg-zinc-100"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
