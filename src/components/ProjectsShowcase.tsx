import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Eye,
  LayoutGrid,
  List,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectMiniUI } from './ProjectMiniUI';
import { TiltCard3D } from './TiltCard3D';

type FilterKey = 'all' | 'featured' | 'screenshots' | 'ai' | 'platforms' | 'events';
type PreviewMode = 'screenshot' | 'mini' | 'iframe';

const AUTO_CYCLE_MS = 3200;

export const ProjectsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [viewLayout, setViewLayout] = useState<'split' | 'grid'>('split');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('screenshot');
  const [screenshotIdx, setScreenshotIdx] = useState(0);
  const [autoCycleEnabled, setAutoCycleEnabled] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);
  const [lightboxShotIdx, setLightboxShotIdx] = useState(0);
  const listContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'featured') return Boolean(p.featured);
    if (filter === 'screenshots') return p.screenshots.length > 0;
    if (filter === 'ai') return p.category === 'AI & Safety' || p.category === 'Concepts';
    if (filter === 'platforms')
      return p.category === 'Platforms' || p.category === 'Education' || p.category === 'Health & Agri';
    if (filter === 'events') return p.category === 'Events';
    return true;
  });

  const activeIndex = Math.max(
    0,
    filteredProjects.findIndex((p) => p.id === selectedId)
  );
  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0] ?? PROJECTS[0];

  const isCyclingActive =
    autoCycleEnabled &&
    !isHovering &&
    !lightboxProject &&
    previewMode !== 'iframe' &&
    filteredProjects.length > 1;

  // Auto-cycle smoothly through every project every 3.2 seconds
  useEffect(() => {
    if (!isCyclingActive) return;
    const timer = window.setInterval(() => {
      setSelectedId((prevId) => {
        const idx = filteredProjects.findIndex((p) => p.id === prevId);
        const nextIdx = idx >= 0 ? (idx + 1) % filteredProjects.length : 0;
        return filteredProjects[nextIdx].id;
      });
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isCyclingActive, filteredProjects]);

  // Reset sub-screenshot & keep clean default mode when switching projects
  useEffect(() => {
    setScreenshotIdx(0);
    if (activeProject.screenshots.length === 0 && previewMode === 'screenshot') {
      setPreviewMode('mini');
    } else if (activeProject.screenshots.length > 0 && previewMode === 'mini') {
      setPreviewMode('screenshot');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProject.id]);

  // Keep user on valid project when switching filters
  useEffect(() => {
    if (!filteredProjects.some((p) => p.id === selectedId) && filteredProjects[0]) {
      setSelectedId(filteredProjects[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  // ESC closes lightbox
  useEffect(() => {
    if (!lightboxProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxProject]);

  const handleManualSelect = (id: string) => {
    setSelectedId(id);
    // Pause auto-cycling on manual click so user can inspect comfortably
    setAutoCycleEnabled(false);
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

  const activeShot =
    activeProject.screenshots[screenshotIdx] ?? activeProject.screenshots[0] ?? null;

  return (
    <section
      id="work"
      className="relative py-20 md:py-24 border-t border-black/8 bg-white overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500 mb-2">
              Selected Work · All 11 Live URLs + CV Concepts
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0C] leading-[1.06] text-balance">
              Built to ship.{' '}
              <span className="text-zinc-400">Live showcase.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Simple Auto-Switch Play/Pause Toggle */}
            <button
              type="button"
              onClick={() => setAutoCycleEnabled((v) => !v)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                autoCycleEnabled
                  ? 'bg-[#0B0B0C] text-white border-[#0B0B0C] hover:bg-zinc-800'
                  : 'bg-white text-[#0B0B0C] border-black/15 hover:bg-zinc-50'
              }`}
              aria-pressed={autoCycleEnabled}
            >
              {autoCycleEnabled ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{isHovering ? 'Paused (Hover)' : 'Pause Auto-Switch'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Auto-Switch</span>
                </>
              )}
            </button>

            {/* Split / Grid toggle */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100">
              <button
                type="button"
                onClick={() => setViewLayout('split')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewLayout === 'split'
                    ? 'bg-white text-[#0B0B0C] shadow-xs'
                    : 'text-zinc-600 hover:text-[#0B0B0C]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                Showcase
              </button>
              <button
                type="button"
                onClick={() => setViewLayout('grid')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewLayout === 'grid'
                    ? 'bg-white text-[#0B0B0C] shadow-xs'
                    : 'text-zinc-600 hover:text-[#0B0B0C]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                All ({filteredProjects.length})
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 border-b border-black/8">
          {(
            [
              { id: 'all', label: `All (${PROJECTS.length})` },
              { id: 'featured', label: 'Featured (5)' },
              { id: 'screenshots', label: 'Live Screenshots (9)' },
              { id: 'platforms', label: 'Platforms & Health' },
              { id: 'events', label: 'Events' },
              { id: 'ai', label: 'AI & Concepts' },
            ] as { id: FilterKey; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-t-md border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'border-[#0B0B0C] text-[#0B0B0C]'
                  : 'border-transparent text-zinc-500 hover:text-[#0B0B0C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {viewLayout === 'split' ? (
          /* Clean Split Editorial Showcase with synchronized auto-switching */
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {/* Left: Crisp settled Browser Preview Stage */}
            <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
              <TiltCard3D maxTilt={1.5} glare={false} className="rounded-2xl">
                <div className="rounded-2xl border border-black/10 bg-[#FAFAFA] overflow-hidden shadow-sm">
                  {/* Minimal Auto-Cycle Progress Line */}
                  <div className="h-[2px] w-full bg-black/5 overflow-hidden">
                    <motion.div
                      key={`${activeProject.id}-${isCyclingActive ? 'run' : 'stop'}`}
                      className="h-full bg-[#0B0B0C] origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isCyclingActive ? 1 : 0 }}
                      transition={{
                        duration: isCyclingActive ? AUTO_CYCLE_MS / 1000 : 0.2,
                        ease: 'linear',
                      }}
                    />
                  </div>

                  {/* Clean Browser Chrome Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-zinc-100/90 border-b border-black/8">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                      </div>
                      <span className="ml-2 text-[11px] font-mono text-zinc-600 truncate max-w-[175px] sm:max-w-[260px]">
                        {activeShot
                          ? activeShot.urlLabel
                          : activeProject.url.replace(/^https?:\/\//, '')}
                      </span>
                    </div>

                    {/* Preview Mode Switcher */}
                    <div className="inline-flex items-center p-0.5 rounded-md bg-black/6 text-[11px]">
                      {activeProject.screenshots.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setPreviewMode('screenshot')}
                          className={`px-2 py-1 rounded font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            previewMode === 'screenshot'
                              ? 'bg-white text-[#0B0B0C] shadow-xs'
                              : 'text-zinc-600 hover:text-[#0B0B0C]'
                          }`}
                        >
                          Screenshot
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setPreviewMode('mini')}
                        className={`px-2 py-1 rounded font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          previewMode === 'mini'
                            ? 'bg-white text-[#0B0B0C] shadow-xs'
                            : 'text-zinc-600 hover:text-[#0B0B0C]'
                        }`}
                      >
                        Mini-UI
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewMode('iframe')}
                        className={`px-2 py-1 rounded font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          previewMode === 'iframe'
                            ? 'bg-white text-[#0B0B0C] shadow-xs'
                            : 'text-zinc-600 hover:text-[#0B0B0C]'
                        }`}
                      >
                        Live Site
                      </button>
                    </div>
                  </div>

                  {/* Settled, Crisp 16:9 Viewport — Zero internal auto-scroll, exact Chrome bar crop */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                    <AnimatePresence mode="wait">
                      {previewMode === 'screenshot' && activeShot ? (
                        <motion.div
                          key={`${activeProject.id}-${activeShot.src}`}
                          initial={{ opacity: 0, scale: 1.015 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="relative w-full h-full overflow-hidden cursor-zoom-in"
                          onClick={() => {
                            setLightboxProject(activeProject);
                            setLightboxShotIdx(screenshotIdx);
                          }}
                        >
                          <img
                            src={activeShot.src}
                            alt={`${activeProject.title} — ${activeShot.label}`}
                            className="w-full h-auto block origin-top"
                            style={{ transform: 'translate3d(0, -12.8%, 0) scale(1.03)' }}
                          />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent flex items-end justify-between px-4 pb-2.5">
                            <span className="text-[11px] font-medium text-white/95 truncate pr-2">
                              {activeShot.label}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] text-white/85 shrink-0">
                              <Maximize2 className="w-3.5 h-3.5" />
                              Inspect
                            </span>
                          </div>
                        </motion.div>
                      ) : previewMode === 'iframe' ? (
                        <motion.div
                          key={`iframe-${activeProject.id}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="relative w-full h-full bg-white"
                        >
                          <iframe
                            src={activeProject.url}
                            title={`Live preview of ${activeProject.title}`}
                            className="w-full h-full border-0"
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-[#0B0B0C]/90 text-white px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="text-zinc-300">
                              If a host blocks iframe embedding, switch to{' '}
                              <button
                                type="button"
                                onClick={() => setPreviewMode('mini')}
                                className="underline text-white cursor-pointer"
                              >
                                Mini-UI
                              </button>{' '}
                              or open live.
                            </span>
                            <a
                              href={activeProject.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-white hover:underline whitespace-nowrap shrink-0"
                            >
                              Open Live <ArrowUpRight className="w-3 h-3" />
                            </a>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`mini-${activeProject.id}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="w-full h-full"
                        >
                          <ProjectMiniUI project={activeProject} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Multi-screenshot switcher (for MedPal / Medaster) */}
                  {activeProject.screenshots.length > 1 && previewMode === 'screenshot' && (
                    <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-zinc-50 border-t border-black/8">
                      {activeProject.screenshots.map((s, idx) => (
                        <button
                          key={s.src}
                          type="button"
                          onClick={() => {
                            setScreenshotIdx(idx);
                            setAutoCycleEnabled(false);
                          }}
                          className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            idx === screenshotIdx
                              ? 'bg-[#0B0B0C] text-white'
                              : 'bg-white border border-black/10 text-zinc-700 hover:border-black/30'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </TiltCard3D>

              {/* Active Project Editorial Summary */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="pt-2 space-y-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0C]">
                        {activeProject.index}. {activeProject.title}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5 tabular-nums">
                        {activeIndex + 1} / {filteredProjects.length} · {activeProject.role} ·{' '}
                        {activeProject.category} · {activeProject.year}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(activeProject.id, activeProject.url)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-black/12 bg-white text-[#0B0B0C] hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedId === activeProject.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy URL
                          </>
                        )}
                      </button>
                      <a
                        href={activeProject.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shimmer-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md bg-[#0B0B0C] text-white hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                      >
                        Open Live Site
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed max-w-2xl">
                    {activeProject.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-zinc-700 font-medium pt-0.5">
                    {activeProject.metrics.map((m, i) => (
                      <React.Fragment key={m}>
                        <span className="tabular-nums">{m}</span>
                        {i < activeProject.metrics.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-300">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {activeProject.secondaryUrl && (
                    <div className="pt-0.5 text-xs text-zinc-500 flex flex-wrap items-center gap-2">
                      <span>Alternate live route:</span>
                      <a
                        href={activeProject.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#0B0B0C] underline underline-offset-4 hover:opacity-75 inline-flex items-center gap-1"
                      >
                        {activeProject.secondaryUrl.replace(/^https?:\/\//, '')}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Crisp Hairline Project List synced with auto-cycle */}
            <div
              ref={listContainerRef}
              className="lg:col-span-5 divide-y divide-black/8 border-t border-b border-black/8"
            >
              {filteredProjects.map((project) => {
                const isActive = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => handleManualSelect(project.id)}
                    className={`w-full text-left relative py-4 px-3.5 rounded-xl transition-colors cursor-pointer block ${
                      isActive ? 'bg-[#0B0B0C] text-white' : 'hover:bg-zinc-50 text-[#0B0B0C]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-xs font-mono tabular-nums shrink-0 ${
                              isActive ? 'text-zinc-400' : 'text-zinc-400'
                            }`}
                          >
                            {project.index}
                          </span>
                          <span className="font-display font-bold text-base sm:text-lg tracking-tight truncate">
                            {project.title}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-xs line-clamp-1 pl-7 ${
                            isActive ? 'text-zinc-300' : 'text-zinc-500'
                          }`}
                        >
                          {project.tagline}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 pt-0.5">
                        <span className="hidden sm:inline text-[11px] font-mono text-zinc-400">
                          {project.screenshots.length > 0 ? 'Shot' : 'Mini-UI'}
                        </span>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${project.title}`}
                          className={`p-1.5 rounded-md transition-colors ${
                            isActive
                              ? 'text-white hover:bg-white/15'
                              : 'text-zinc-500 hover:bg-black/6 hover:text-[#0B0B0C]'
                          }`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Clean Settled All-13 Gallery Grid (no auto-scroll inside screenshots) */
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {filteredProjects.map((project) => {
              const firstShot = project.screenshots[0];
              const isHighlighted = project.id === activeProject.id;
              return (
                <TiltCard3D key={project.id} maxTilt={2} glare={false} className="rounded-2xl flex">
                  <article
                    onClick={() => handleManualSelect(project.id)}
                    className={`group flex flex-col w-full rounded-2xl border bg-[#FAFAFA] overflow-hidden transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'border-[#0B0B0C] ring-1 ring-[#0B0B0C]/15 shadow-sm'
                        : 'border-black/10 hover:border-black/25'
                    }`}
                  >
                    {/* Settled, Crisp 16:9 Screenshot Window — Chrome cropped cleanly */}
                    <div className="relative aspect-video w-full overflow-hidden bg-zinc-950 border-b border-black/8">
                      {firstShot ? (
                        <div
                          className="relative w-full h-full cursor-zoom-in overflow-hidden"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxProject(project);
                            setLightboxShotIdx(0);
                          }}
                        >
                          <img
                            src={firstShot.src}
                            alt={`${project.title} screenshot`}
                            loading="lazy"
                            className="w-full h-auto block origin-top"
                            style={{ transform: 'translate3d(0, -12.8%, 0) scale(1.03)' }}
                          />
                        </div>
                      ) : (
                        <ProjectMiniUI project={project} />
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxProject(project);
                          setLightboxShotIdx(0);
                        }}
                        className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/70 text-white text-[10px] font-medium hover:bg-black transition-colors cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        Zoom
                      </button>
                    </div>

                    {/* Card body */}
                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500 mb-1">
                          <span className="font-mono tabular-nums">
                            {project.index} · {project.category}
                          </span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-[#0B0B0C]">
                          {project.title}
                        </h3>
                        <p className="text-xs text-zinc-600 mt-1 line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-black/8 gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopy(project.id, project.url);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-[#0B0B0C] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedId === project.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy URL
                            </>
                          )}
                        </button>

                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B0B0C] hover:underline whitespace-nowrap shrink-0"
                        >
                          Open Live Site
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-black/10">
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-base sm:text-lg text-[#0B0B0C] truncate">
                    {lightboxProject.title} — {lightboxProject.tagline}
                  </h4>
                  <p className="text-[11px] font-mono text-zinc-500 truncate">
                    {lightboxProject.url}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={lightboxProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#0B0B0C] text-white text-xs font-medium hover:bg-zinc-800 whitespace-nowrap"
                  >
                    Open Live <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxProject(null)}
                    aria-label="Close lightbox"
                    className="p-2 rounded-md text-zinc-600 hover:bg-zinc-100 hover:text-[#0B0B0C] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto custom-scroll bg-zinc-950 flex flex-col">
                {lightboxProject.screenshots.length > 0 ? (
                  <div className="relative w-full overflow-hidden bg-zinc-950">
                    <img
                      src={
                        lightboxProject.screenshots[lightboxShotIdx]?.src ??
                        lightboxProject.screenshots[0].src
                      }
                      alt={lightboxProject.title}
                      className="w-full h-auto object-contain block"
                      style={{ marginTop: '-8.35%' }}
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/9] w-full">
                    <ProjectMiniUI project={lightboxProject} />
                  </div>
                )}
              </div>

              <div className="px-5 py-4 bg-white border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-zinc-600 max-w-2xl">{lightboxProject.description}</p>
                {lightboxProject.screenshots.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    {lightboxProject.screenshots.map((s, idx) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setLightboxShotIdx(idx)}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                          lightboxShotIdx === idx
                            ? 'bg-[#0B0B0C] text-white'
                            : 'bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        Shot {idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
