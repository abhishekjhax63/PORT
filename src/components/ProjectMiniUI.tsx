import React, { useState } from 'react';
import {
  Activity,
  Camera,
  Check,
  Cloud,
  FileText,
  Flame,
  Film,
  HeartPulse,
  MapPin,
  Radar,
  Scan,
  Search,
  ShieldAlert,
  Sprout,
  Utensils,
  Zap,
  GraduationCap,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

export const ProjectMiniUI: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [interactiveVal, setInteractiveVal] = useState(0);

  if (project.id === 'formshala') {
    const tools = ['Marriage Biodata', 'OMR Sheet Maker', 'ID Card Studio', 'Shaadi Card Maker'];
    return (
      <div className="w-full h-full bg-[#09090B] text-white flex flex-col justify-between p-5 font-sans">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-[#E11D48] flex items-center justify-center font-bold text-xs">
              F
            </span>
            <span className="font-display font-bold text-sm tracking-tight">FORMSHALA</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-400">64 Tools · 30K Clicks/mo</span>
        </div>
        <div className="my-3">
          <div className="font-display font-extrabold text-xl leading-tight">
            YOUR DIGITAL WORLD.
            <br />
            <span className="text-[#E11D48]">ONE PLATFORM.</span>
          </div>
          <div className="mt-3 flex items-center gap-2 bg-white/8 rounded-lg px-3 py-2 border border-white/10">
            <Search className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-xs text-zinc-300">Search OMR, biodata, PDF tools...</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {tools.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setInteractiveVal(i)}
              className={`text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                interactiveVal === i
                  ? 'bg-white text-[#0B0B0C] border-white'
                  : 'bg-white/5 text-zinc-200 border-white/10 hover:bg-white/10'
              }`}
            >
              <FileText className="w-3.5 h-3.5 mb-1 opacity-80" />
              <div className="text-[11px] font-semibold leading-tight">{t}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'medpal') {
    const bloodGroups = ['A+', 'O+', 'B+', 'AB+'];
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0B1622] to-[#17283A] text-white flex flex-col justify-between p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-[#D4B46A]" />
            <span className="font-display font-bold text-sm">MEDASTER / MEDIPAL</span>
          </div>
          <span className="text-[10px] font-mono text-[#D4B46A]">SOS Ready</span>
        </div>
        <div>
          <div className="font-display text-xl font-bold leading-snug">
            Healthcare, <span className="italic text-[#D4B46A]">reimagined</span> for everyone.
          </div>
          <p className="text-xs text-zinc-300 mt-1.5">
            Instant blood donor discovery, bed availability, and emergency SOS coordination.
          </p>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            {bloodGroups.map((g, i) => (
              <button
                key={g}
                type="button"
                onClick={() => setInteractiveVal(i)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  interactiveVal === i
                    ? 'bg-[#E11D48] text-white'
                    : 'bg-white/10 text-zinc-200 hover:bg-white/20'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between bg-white/8 rounded-lg px-3 py-2 text-[11px]">
            <span className="text-zinc-300">Selected Blood Group: {bloodGroups[interactiveVal]}</span>
            <span className="font-mono text-[#D4B46A]">Verified Demo</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'roadnet-ai') {
    const severities = [
      { label: 'Low (<2%)', color: 'text-emerald-400', note: 'Minor surface ripple' },
      { label: 'Medium (2–8%)', color: 'text-amber-400', note: 'Projected pothole alert' },
      { label: 'High (≥8%)', color: 'text-rose-400', note: 'Immediate authority tag' },
    ];
    return (
      <div className="w-full h-full bg-[#15181C] text-white flex flex-col justify-between p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Radar className="w-4 h-4 text-[#FACC15]" />
            <span className="font-display font-bold text-sm">ROADNET AI</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-400">25.5624, 85.5803</span>
        </div>
        <div className="bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center my-2">
          <Camera className="w-6 h-6 text-[#FACC15] mb-1.5" />
          <div className="text-xs font-semibold">YOLOv8 + Gemini Vision Scanner</div>
          <div className={`text-[11px] font-mono mt-1 ${severities[interactiveVal].color}`}>
            {severities[interactiveVal].label} — {severities[interactiveVal].note}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {severities.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setInteractiveVal(i)}
              className={`py-2 px-2 rounded-lg text-[10px] font-semibold border transition-colors cursor-pointer ${
                interactiveVal === i
                  ? 'bg-[#FACC15] text-[#0B0B0C] border-[#FACC15]'
                  : 'bg-white/5 text-zinc-300 border-white/10'
              }`}
            >
              {s.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'yaduvansham') {
    const batches = [
      { name: 'Foundation Batch', time: 'Mon–Fri · 4:00 PM', seats: 'Active' },
      { name: 'Board Prep XII', time: 'Daily · 6:00 PM', seats: 'Open' },
      { name: 'Competitive Math', time: 'Sat–Sun · 9:00 AM', seats: 'Fast Filling' },
    ];
    return (
      <div className="w-full h-full bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between p-5 border border-black/5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#2563EB]" />
            <span className="font-display font-bold text-sm">Yaduvansham Classes</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500">Live Portal</span>
        </div>
        <div className="my-2">
          <div className="font-display font-extrabold text-xl leading-tight">
            Structured coaching built for <span className="text-[#2563EB]">student results.</span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Batch discovery, syllabus schedules, and instant student inquiry flows.
          </p>
        </div>
        <div className="space-y-1.5">
          {batches.map((b, i) => (
            <button
              key={b.name}
              type="button"
              onClick={() => setInteractiveVal(i)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                interactiveVal === i
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="text-xs font-semibold">{b.name}</div>
                <div className={`text-[10px] ${interactiveVal === i ? 'text-blue-100' : 'text-slate-500'}`}>
                  {b.time}
                </div>
              </div>
              <span className="text-[10px] font-mono">{b.seats}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'clipsetu') {
    const steps = ['Import Raw Clip', 'Auto Caption Prep', '9:16 Vertical Crop', 'Export Ready'];
    return (
      <div className="w-full h-full bg-[#130E24] text-white flex flex-col justify-between p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-[#A78BFA]" />
            <span className="font-display font-bold text-sm">ClipSetu</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-400">50M+ Workflow</span>
        </div>
        <div>
          <div className="font-display font-extrabold text-xl leading-tight">
            Clip faster. <span className="text-[#A78BFA]">Publish everywhere.</span>
          </div>
          <p className="text-xs text-zinc-300 mt-1">
            Streamlined short-form editing &amp; queue tracker for high-output creators.
          </p>
        </div>
        <div className="space-y-1.5">
          {steps.map((step, i) => (
            <button
              key={step}
              type="button"
              onClick={() => setInteractiveVal(i)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/6 hover:bg-white/10 transition-colors cursor-pointer text-left"
            >
              <span className="text-xs text-zinc-100 flex items-center gap-2">
                {i <= interactiveVal ? (
                  <Check className="w-3.5 h-3.5 text-[#A78BFA]" />
                ) : (
                  <span className="w-3.5 h-3.5 rounded-full border border-white/30 inline-block" />
                )}
                {step}
              </span>
              <span className="text-[10px] font-mono text-zinc-400">0{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'sentinelx') {
    const states = ['Armed', 'Tamper Check', 'Alert Ready'];
    return (
      <div className="w-full h-full bg-[#090D16] text-white flex flex-col justify-between p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-sky-400" />
            <span className="font-display font-bold text-sm">SentinelX</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-400">Anti-Theft Concept</span>
        </div>
        <div className="my-2">
          <div className="font-display font-bold text-xl">Device &amp; Personal Guard</div>
          <p className="text-xs text-zinc-300 mt-1">
            Unauthorized motion sensing with rapid owner alert and recovery concept.
          </p>
        </div>
        <div className="flex gap-2">
          {states.map((st, i) => (
            <button
              key={st}
              type="button"
              onClick={() => setInteractiveVal(i)}
              className={`flex-1 py-2.5 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                interactiveVal === i ? 'bg-sky-500 text-white' : 'bg-white/8 text-zinc-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'visioncount-ai') {
    return (
      <div className="w-full h-full bg-[#07181E] text-white flex flex-col justify-between p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Scan className="w-4 h-4 text-cyan-400" />
            <span className="font-display font-bold text-sm">VisionCount AI</span>
          </div>
          <span className="text-[10px] font-mono text-cyan-300">Webcam Counter</span>
        </div>
        <div className="bg-black/40 border border-cyan-500/25 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-zinc-400">Simulated Frame Tally</div>
            <div className="font-display text-3xl font-extrabold tabular-nums text-cyan-300">
              {14 + interactiveVal}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInteractiveVal((v) => v + 1)}
            className="px-3 py-2 rounded-lg bg-cyan-400 text-[#07181E] text-xs font-bold cursor-pointer hover:bg-cyan-300 transition-colors"
          >
            + Count
          </button>
        </div>
        <div className="text-[11px] text-zinc-400">
          Browser-first webcam counting concept for classrooms, inventory &amp; campus events.
        </div>
      </div>
    );
  }

  // Fallback bespoke card for remaining live-screenshot projects when toggled to Mini-UI
  const iconMap: Record<string, React.ReactNode> = {
    'aws-community': <Cloud className="w-5 h-5 text-[#FF9900]" />,
    krishak: <Sprout className="w-5 h-5 text-emerald-400" />,
    'spido-event': <Flame className="w-5 h-5 text-rose-500" />,
    m2gi: <Activity className="w-5 h-5 text-orange-400" />,
    'try-eat': <Utensils className="w-5 h-5 text-emerald-400" />,
    workshop: <Zap className="w-5 h-5 text-orange-400" />,
  };

  return (
    <div
      className="w-full h-full text-white flex flex-col justify-between p-5"
      style={{ backgroundColor: project.surfaceBg }}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          {iconMap[project.id] ?? <MapPin className="w-4 h-4 text-white" />}
          <span className="font-display font-bold text-sm">{project.title}</span>
        </div>
        <span className="text-[10px] font-mono text-zinc-400">{project.year}</span>
      </div>
      <div className="my-2">
        <div className="font-display font-extrabold text-xl leading-tight">{project.tagline}</div>
        <p className="text-xs text-zinc-300 mt-1.5 line-clamp-3">{project.description}</p>
      </div>
      <div className="space-y-1.5">
        {project.highlights.slice(0, 2).map((h) => (
          <div key={h} className="text-[11px] text-zinc-200 bg-white/8 rounded-lg px-3 py-2">
            {h}
          </div>
        ))}
      </div>
    </div>
  );
};
