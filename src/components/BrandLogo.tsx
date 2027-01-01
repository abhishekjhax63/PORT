import React, { useState } from 'react';
import { Award, Cloud, Megaphone, Trophy, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const AmityLogo: React.FC<{
  className?: string;
  variant?: 'card' | 'inline';
}> = ({ className = 'w-28 h-28', variant = 'card' }) => {
  const [candidateIdx, setCandidateIdx] = useState(0);
  const failedAll = candidateIdx >= PROFILE.amityLogoCandidates.length;

  const isInline = variant === 'inline';

  if (failedAll) {
    return (
      <div
        className={`${className} flex flex-col items-center justify-center rounded-xl bg-[#002D72] text-white ${
          isInline ? 'p-1' : 'p-3'
        } relative overflow-hidden shadow-xs shrink-0`}
        aria-label="Amity University Patna Crest"
      >
        <svg
          viewBox="0 0 64 64"
          className={isInline ? 'w-full h-full' : 'w-12 h-12 mb-1'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M32 6L54 14V31C54 44.5 44.4 54.4 32 58C19.6 54.4 10 44.5 10 31V14L32 6Z"
            fill="#FDB913"
            fillOpacity="0.18"
            stroke="#FDB913"
            strokeWidth="2.8"
          />
          <path
            d="M32 16L43 44H36.6L34.3 37.8H29.7L27.4 44H21L32 16ZM33.1 33L32 25.8L30.9 33H33.1Z"
            fill="#FDB913"
          />
        </svg>
        {!isInline && (
          <span className="font-display font-bold text-[10px] tracking-[0.14em] leading-tight text-white">
            AMITY
          </span>
        )}
      </div>
    );
  }

  if (isInline) {
    return (
      <div
        className={`${className} flex items-center justify-center shrink-0`}
        title="Amity University Patna"
      >
        <img
          src={PROFILE.amityLogoCandidates[candidateIdx]}
          alt="Amity University logo"
          referrerPolicy="no-referrer"
          onError={() => setCandidateIdx((i) => i + 1)}
          className="w-full h-full object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} flex items-center justify-center rounded-2xl bg-white p-3.5 border border-black/8 shadow-sm shrink-0`}
      title="Amity University Patna"
    >
      <img
        src={PROFILE.amityLogoCandidates[candidateIdx]}
        alt="Amity University logo"
        referrerPolicy="no-referrer"
        onError={() => setCandidateIdx((i) => i + 1)}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export const JourneyBrandMark: React.FC<{
  type: 'amity' | 'aws' | 'ambassador' | 'hackathon' | 'certifications';
}> = ({ type }) => {
  if (type === 'amity') {
    return (
      <div className="flex flex-col items-center gap-3">
        <AmityLogo className="w-20 h-20 md:w-24 md:h-24 p-2" />
        <div className="text-center">
          <div className="font-display text-lg font-bold tracking-tight text-[#0B0B0C]">
            Amity University
          </div>
          <div className="text-xs text-zinc-500">Patna Campus · B.Tech CSE (Core)</div>
        </div>
      </div>
    );
  }

  if (type === 'aws') {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="w-32 h-32 md:w-36 md:h-36 rounded-2xl bg-[#111422] flex flex-col items-center justify-center p-4 shadow-sm border border-black/10">
          <Cloud className="w-10 h-10 text-[#FF9900] mb-2" strokeWidth={2} />
          <span className="font-display text-xl font-extrabold text-white tracking-tight leading-none">
            AWS
          </span>
          <span className="text-[10px] tracking-[0.14em] text-[#FF9900] font-semibold mt-1">
            BUILDER GROUP
          </span>
        </div>
        <div className="text-center">
          <div className="font-display text-lg font-bold tracking-tight text-[#0B0B0C]">
            130+ Attendees
          </div>
          <div className="text-xs text-zinc-500">Campus Cloud &amp; AI Event</div>
        </div>
      </div>
    );
  }

  if (type === 'ambassador') {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="w-32 h-32 md:w-36 md:h-36 rounded-2xl bg-[#FFF7ED] border border-orange-200 flex flex-col items-center justify-center p-4 shadow-sm">
          <Megaphone className="w-9 h-9 text-[#EA580C] mb-2" strokeWidth={2} />
          <span className="font-display text-2xl font-extrabold text-[#0B0B0C] leading-none tabular-nums">
            5
          </span>
          <span className="text-[10px] tracking-[0.1em] text-zinc-600 font-semibold mt-1 text-center">
            PARTNER BRANDS
          </span>
        </div>
        <div className="text-center">
          <div className="font-display text-lg font-bold tracking-tight text-[#0B0B0C]">
            Campus Leader
          </div>
          <div className="text-xs text-zinc-500">FireBlaze · Buyhatke · SmartBridge</div>
        </div>
      </div>
    );
  }

  if (type === 'hackathon') {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="w-32 h-32 md:w-36 md:h-36 rounded-2xl bg-[#0B0B0C] flex flex-col items-center justify-center p-4 shadow-sm">
          <Trophy className="w-10 h-10 text-[#FACC15] mb-2" strokeWidth={1.9} />
          <span className="font-display text-2xl font-extrabold text-white leading-none tabular-nums">
            4× Win
          </span>
          <span className="text-[10px] tracking-[0.12em] text-zinc-400 font-medium mt-1">
            QUAD AI · 8TH
          </span>
        </div>
        <div className="text-center">
          <div className="font-display text-lg font-bold tracking-tight text-[#0B0B0C]">
            50M+ Reach
          </div>
          <div className="text-xs text-zinc-500">Hackathons &amp; Content Scale</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-32 h-32 md:w-36 md:h-36 rounded-2xl bg-[#F4F4F5] border border-black/10 flex flex-col items-center justify-center p-4 shadow-sm">
        <div className="flex items-center gap-1.5 mb-2 text-[#0B0B0C]">
          <GraduationCap className="w-7 h-7" strokeWidth={1.9} />
          <Award className="w-6 h-6 text-[#B8974E]" strokeWidth={1.9} />
        </div>
        <span className="font-display text-base font-extrabold text-[#0B0B0C] leading-tight text-center">
          ADCA &amp; Tally
        </span>
        <span className="text-[10px] tracking-[0.08em] text-zinc-600 font-medium mt-1 text-center">
          + AI &amp; WEB DEV
        </span>
      </div>
      <div className="text-center">
        <div className="font-display text-lg font-bold tracking-tight text-[#0B0B0C]">
          5 Credentials
        </div>
        <div className="text-xs text-zinc-500">Formal &amp; Practical Learning</div>
      </div>
    </div>
  );
};

export const TechLogoIcon: React.FC<{
  src?: string;
  alt: string;
  fallbackSymbol: string;
  brandColor: string;
  className?: string;
}> = ({ src, alt, fallbackSymbol, brandColor, className = 'w-6 h-6' }) => {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <span
        className="font-mono font-bold text-xs leading-none select-none flex items-center justify-center"
        style={{ color: brandColor === '#FFFFFF' ? '#0B0B0C' : brandColor }}
        aria-label={alt}
      >
        {fallbackSymbol}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`${className} object-contain select-none pointer-events-none`}
      loading="lazy"
    />
  );
};
