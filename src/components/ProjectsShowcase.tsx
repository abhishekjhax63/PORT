import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectMiniUI } from './ProjectMiniUI';
import { TiltCard3D } from './TiltCard3D';
import { MaskedLineReveal } from './ScrollReveal';

type FilterKey = 'all' | 'featured' | 'screenshots' | 'platforms' | 'events' | 'ai';
type PreviewMode = 'screenshot' | 'mini' | 'iframe';

function matchesFilter(project: ProjectItem, filter: FilterKey): boolean {
  if (filter === 'featured') return Boolean(project.featured);
  if (filter === 'screenshots') return project.screenshots.length > 0;
  if (filter === 'platforms')
    return (
      project.category === 'Platforms' ||
      project.category === 'Education' ||
      project.category === 'Health & Agri'
    );
  if (filter === 'events') return project.category === 'Events';
  if (filter === 'ai') return project.category === 'AI & Safety' || project.category === 'Concepts';
  return true;
}

export const ProjectsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null);
  const [inspectMode, setInspectMode] = useState<PreviewMode>('screenshot');
  const [inspectShotIdx, setInspectShotIdx] = useState(0);

  const filterTabs = useMemo(
    () =>
      (
        [
          { id: 'all', label: `All (${PROJECTS.length})` },
          { id: 'featured', label: `Featured (${PROJECTS.filter((p) => matchesFilter(p, 'featured')).length})` },
          {
            id: 'screenshots',
            label: `Live Screenshots (${PROJECTS.filter((p) => matchesFilter(p, 'screenshots')).length})`,
          },
          { id: 'platforms', label: 'Platforms & Health' },
          { id: 'events', label: 'Events' },
          { id: 'ai', label: 'AI & Safety' },
        ] as { id: FilterKey; label: string }[]
      ),
    []
  );

  const filteredProjects = useMemo(
    () => PROJECTS.filter((p) => matchesFilter(p, filter)),
    [filter]
  );

  // ESC closes inspect modal
  useEffect(() => {
    if (!inspectProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspectProject]);

  const openInspectModal = (project: ProjectItem, startMode?: PreviewMode, shotIdx = 0) => {
    setInspectProject(project);
    setInspectShotIdx(shotIdx);
    setInspectMode(startMode ?? (project.screenshots.length > 0 ? 'screenshot' : 'mini'));
  };

  const handleCopy = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const inspectShot =
    inspectProject?.screenshots[inspectShotIdx] ?? inspectProject?.screenshots[0] ?? null;

  return (
    <section
      id="work"
      className="relative pt-12 pb-8 md:pt-14 md:pb-10 border-t border-black/8 bg-white overflow-x-clip"
    >
      {/* Subtle drifting editorial depth aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[460px] h-[460px] rounded-full bg-zinc-200/40 blur-3xl ambient-aura"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -left-32 w-[420px] h-[420px] rounded-full bg-zinc-100/80 blur-3xl ambient-aura-slow"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Gallery Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500 mb-2">
              Selected Work · All 11 Live Shipped Projects
            </p>
            <MaskedLineReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0C] leading-[1.06] text-balance">
                Built to ship.{' '}
                <span className="text-zinc-400">Live showcase.</span>
              </h2>
            </MaskedLineReveal>
            <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 max-w-2xl leading-relaxed">
              Every project below sits in its own interactive 3D card — hover for depth and light-sweep, inspect screenshots or live embeds, or jump straight to the deployed site.
            </p>
          </div>

          <div className="text-xs font-mono text-zinc-500 tabular-nums shrink-0">
            Showing {filteredProjects.length} of {PROJECTS.length} builds
          </div>
        </div>

        {/* Interactive Filter Tabs with smooth Framer Motion layoutId pill */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-10 border-b border-black/8">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-zinc-100/90 border border-black/6">
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-600 hover:text-[#0B0B0C]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#0B0B0C] shadow-[0_3px_0_#000000,0_6px_14px_-4px_rgba(11,11,12,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery-Grade Bento Grid: every project gets its own standalone 3D card */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              // Exact 4 full rows in All view: 01 Formshala (2) + 02 MedPal (1) | 03-05 (3) | 06-08 (3) | 09-11 (3)
              const isWideBento = filter === 'all' && project.id === 'formshala';
              const firstShot = project.screenshots[0];
              const keyMetric = project.metrics[0];

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx % 3, 2) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                    layout: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className={`flex ${isWideBento ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'}`}
                >
                  <TiltCard3D
                    maxTilt={isWideBento ? 2.5 : 3.8}
                    glare={true}
                    className="rounded-2xl w-full flex"
                  >
                    <article className="group flex flex-col w-full rounded-2xl border border-black/10 bg-[#FAFAFA] overflow-hidden shadow-[0_6px_0_rgba(11,11,12,0.04),0_16px_32px_-20px_rgba(11,11,12,0.22)] hover:border-black/25 hover:shadow-[0_10px_0_rgba(11,11,12,0.06),0_24px_42px_-20px_rgba(11,11,12,0.3)] transition-all duration-300">
                      {/* Seamless Chrome-Cropped Media Stage with velvety bottom fade (NO hard cut line) */}
                      <div
                        className={`relative w-full overflow-hidden bg-[#FAFAFA] cursor-pointer ${
                          isWideBento ? 'aspect-[16/9] lg:aspect-[19/9]' : 'aspect-video'
                        }`}
                        onClick={() => openInspectModal(project)}
                      >
                        <div
                          className="w-full h-full"
                          style={{
                            WebkitMaskImage:
                              'linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%)',
                            maskImage:
                              'linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%)',
                          }}
                        >
                          {firstShot ? (
                            <img
                              src={firstShot.src}
                              alt={`${project.title} — ${firstShot.label}`}
                              loading="lazy"
                              className="w-full h-auto block origin-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                              style={{ transform: 'translate3d(0, -12.8%, 0) scale(1.03)' }}
                            />
                          ) : (
                            <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                              <ProjectMiniUI project={project} />
                            </div>
                          )}
                        </div>

                        {/* Matching #FAFAFA seamless surface dissolve — eliminates any sharp horizontal edge */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA]/65 to-transparent"
                        />

                        {/* Clean hover inspect affordance floating subtly above fade */}
                        <div className="pointer-events-none absolute top-3 right-3 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0B0B0C]/85 text-white text-[11px] font-medium backdrop-blur-xs shadow-sm">
                          <Maximize2 className="w-3 h-3" />
                          Inspect
                        </div>
                      </div>

                      {/* Clean Editorial Card Body tucked subtly into faded edge */}
                      <div className="relative z-10 -mt-5 px-5 sm:px-6 pb-5 sm:pb-6 pt-1 flex flex-col flex-1 justify-between gap-5">
                        <div className="space-y-2.5">
                          {/* Bold Index + Zero-Pill Metadata Line */}
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-[11px] font-mono text-zinc-500 truncate">
                              {project.category} · {project.role} · {project.year}
                            </span>
                            <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.04em] text-zinc-200 group-hover:text-[#0B0B0C] transition-colors leading-none tabular-nums shrink-0">
                              {project.index}
                            </span>
                          </div>

                          <h3
                            className={`font-display font-bold tracking-tight text-[#0B0B0C] leading-tight ${
                              isWideBento ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                            }`}
                          >
                            {project.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-2">
                            {project.description}
                          </p>

                          {/* Key Metric Highlight (unboxed typographic proof) */}
                          <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#0B0B0C]">
                            <span className="tabular-nums">{keyMetric}</span>
                            {isWideBento &&
                              project.metrics.slice(1, 3).map((m) => (
                                <React.Fragment key={m}>
                                  <span aria-hidden="true" className="text-zinc-300">
                                    ·
                                  </span>
                                  <span className="text-zinc-600 tabular-nums">{m}</span>
                                </React.Fragment>
                              ))}
                          </div>
                        </div>

                        {/* Crisp 3D Tactile Card Footer Actions */}
                        <div className="pt-4 border-t border-black/8 flex flex-wrap items-center justify-between gap-2.5">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <button
                              type="button"
                              onClick={() => openInspectModal(project)}
                              className="btn-3d-light inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              Inspect
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopy(project.id, project.url)}
                              aria-label={`Copy ${project.title} URL`}
                              title="Copy URL"
                              className="btn-3d-light inline-flex items-center justify-center p-2 rounded-lg text-xs font-medium cursor-pointer shrink-0"
                            >
                              {copiedId === project.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-3d-dark inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0"
                          >
                            Visit Live Site
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Sleek Inspect / Preview Modal (Screenshot / Mini-UI / Live Iframe + Copy URL) */}
      <AnimatePresence>
        {inspectProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 10, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-black/10"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-black/10 bg-[#FAFAFA]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {inspectProject.index}
                    </span>
                    <h4 className="font-display font-bold text-base sm:text-lg text-[#0B0B0C] truncate">
                      {inspectProject.title}
                    </h4>
                  </div>
                  <p className="text-[11px] font-mono text-zinc-500 truncate max-w-md">
                    {inspectProject.url}
                  </p>
                </div>

                {/* Preview Mode Switcher */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center p-0.5 rounded-lg bg-zinc-200/70 text-[11px]">
                    {inspectProject.screenshots.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setInspectMode('screenshot')}
                        className={`px-2.5 py-1.5 rounded-md font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                          inspectMode === 'screenshot'
                            ? 'bg-white text-[#0B0B0C] shadow-xs'
                            : 'text-zinc-600 hover:text-[#0B0B0C]'
                        }`}
                      >
                        Screenshot
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setInspectMode('mini')}
                      className={`px-2.5 py-1.5 rounded-md font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        inspectMode === 'mini'
                          ? 'bg-white text-[#0B0B0C] shadow-xs'
                          : 'text-zinc-600 hover:text-[#0B0B0C]'
                      }`}
                    >
                      Mini-UI
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectMode('iframe')}
                      className={`px-2.5 py-1.5 rounded-md font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        inspectMode === 'iframe'
                          ? 'bg-white text-[#0B0B0C] shadow-xs'
                          : 'text-zinc-600 hover:text-[#0B0B0C]'
                      }`}
                    >
                      Live Site
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setInspectProject(null)}
                    aria-label="Close inspect modal"
                    className="btn-3d-light p-2 rounded-lg text-zinc-700 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Preview Viewport */}
              <div className="flex-1 overflow-y-auto custom-scroll bg-zinc-950 flex flex-col">
                <AnimatePresence mode="wait">
                  {inspectMode === 'screenshot' && inspectShot ? (
                    <motion.div
                      key={inspectShot.src}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="relative w-full overflow-hidden bg-zinc-950"
                    >
                      <img
                        src={inspectShot.src}
                        alt={`${inspectProject.title} — ${inspectShot.label}`}
                        className="w-full h-auto object-contain block"
                        style={{ marginTop: '-8.35%' }}
                      />
                    </motion.div>
                  ) : inspectMode === 'iframe' ? (
                    <motion.div
                      key={`iframe-${inspectProject.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="relative w-full aspect-video min-h-[380px] bg-white"
                    >
                      <iframe
                        src={inspectProject.url}
                        title={`Live preview of ${inspectProject.title}`}
                        className="w-full h-full border-0"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-[#0B0B0C]/92 text-white px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="text-zinc-300">
                          If a host blocks iframe embedding, switch to{' '}
                          <button
                            type="button"
                            onClick={() => setInspectMode('mini')}
                            className="underline text-white cursor-pointer"
                          >
                            Mini-UI
                          </button>{' '}
                          or open live.
                        </span>
                        <a
                          href={inspectProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-white hover:underline whitespace-nowrap"
                        >
                          Open Live <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`mini-${inspectProject.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-full aspect-video min-h-[360px]"
                    >
                      <ProjectMiniUI project={inspectProject} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Modal Footer Details & Actions */}
              <div className="px-5 py-4 bg-white border-t border-black/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <p className="text-xs sm:text-sm text-zinc-700 max-w-2xl leading-relaxed">
                    {inspectProject.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-zinc-500">
                    {inspectProject.metrics.map((m, i) => (
                      <React.Fragment key={m}>
                        <span className="text-[#0B0B0C] font-medium tabular-nums">{m}</span>
                        {i < inspectProject.metrics.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-300">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                    <span aria-hidden="true" className="text-zinc-300">
                      ·
                    </span>
                    <span>{inspectProject.stack.join(' / ')}</span>
                  </div>
                  {inspectProject.secondaryUrl && (
                    <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                      <span>Alternate live route:</span>
                      <a
                        href={inspectProject.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#0B0B0C] underline underline-offset-2 inline-flex items-center gap-0.5 hover:opacity-75"
                      >
                        {inspectProject.secondaryUrl.replace(/^https?:\/\//, '')}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {inspectProject.screenshots.length > 1 && inspectMode === 'screenshot' && (
                    <div className="flex items-center gap-1.5 mr-1">
                      {inspectProject.screenshots.map((s, idx) => (
                        <button
                          key={s.src}
                          type="button"
                          onClick={() => setInspectShotIdx(idx)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer transition-all ${
                            inspectShotIdx === idx ? 'btn-3d-dark' : 'btn-3d-light'
                          }`}
                        >
                          {s.label.split(' ')[0]} {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCopy(inspectProject.id, inspectProject.url)}
                    className="btn-3d-light inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {copiedId === inspectProject.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copied URL
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy URL
                      </>
                    )}
                  </button>
                  <a
                    href={inspectProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d-dark inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap"
                  >
                    Visit Live Site
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
