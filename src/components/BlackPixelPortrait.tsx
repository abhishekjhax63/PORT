import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Grid, Image as ImageIcon, ScanFace } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type PortraitMode = 'halftone' | 'pixels' | 'original';

interface PixelParticle {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface RippleWave {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

interface TileGridState {
  cols: number;
  rows: number;
  cell: number;
  ox: Float32Array;
  oy: Float32Array;
  x: Float32Array;
  y: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  hasInk: Uint8Array;
  active: Uint8Array;
}

/**
 * Strips the cream/white paper background from the high-definition halftone JPEG
 * into a crisp, pure-#0B0B0C transparent offscreen canvas so zero rectangular box
 * or white backdrop ever appears on #F7F7F5 (even over the subtle hero dot grid).
 */
function buildTransparentHalftoneCanvas(img: HTMLImageElement, size = 760): HTMLCanvasElement | null {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, size, size);

  const imageData = ctx.getImageData(0, 0, size, size);
  const d = imageData.data;

  // Measure paper background luminance from multiple margin points
  const samplePoints = [
    [8, 8],
    [size - 9, 8],
    [Math.round(size * 0.25), 8],
    [Math.round(size * 0.75), 8],
    [8, Math.round(size * 0.3)],
    [size - 9, Math.round(size * 0.3)],
    [8, Math.round(size * 0.5)],
    [size - 9, Math.round(size * 0.5)],
  ];
  let sumLum = 0;
  let minPaperLum = 255;
  for (const [sx, sy] of samplePoints) {
    const idx = (sy * size + sx) * 4;
    const lum = 0.299 * d[idx] + 0.587 * d[idx + 1] + 0.114 * d[idx + 2];
    sumLum += lum;
    if (lum < minPaperLum) minPaperLum = lum;
  }
  const avgPaperLum = sumLum / samplePoints.length;

  // Remove background paper + faint cream grain completely while keeping crisp halftone dots
  const transparentAt = Math.max(185, Math.min(226, Math.min(avgPaperLum - 20, minPaperLum - 12)));
  const opaqueAt = Math.max(115, transparentAt - 48);
  const span = Math.max(1, transparentAt - opaqueAt);

  // Edge feathering eliminates harsh rectangular edges on the bottom/side hoodie crop
  const bottomFadeStart = size * 0.90;
  const sideFadeWidth = size * 0.065;

  for (let y = 0; y < size; y++) {
    let bottomMask = 1;
    if (y > bottomFadeStart) {
      bottomMask = Math.max(0, 1 - (y - bottomFadeStart) / (size - bottomFadeStart));
      bottomMask = bottomMask * bottomMask * (3 - 2 * bottomMask);
    }

    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];

      if (lum >= transparentAt) {
        d[i + 3] = 0;
        continue;
      }

      let inkAlpha = lum <= opaqueAt ? 1 : (transparentAt - lum) / span;
      // Smooth contrast boost so facial features and halftone dots stay crisp
      inkAlpha = Math.min(1, inkAlpha * 1.12);

      // Gentle left/right edge feather strictly on lower hoodie corners so no vertical box edge shows
      let sideMask = 1;
      if (x < sideFadeWidth) {
        sideMask = x / sideFadeWidth;
        sideMask = sideMask * sideMask * (3 - 2 * sideMask);
      } else if (x > size - 1 - sideFadeWidth) {
        sideMask = (size - 1 - x) / sideFadeWidth;
        sideMask = sideMask * sideMask * (3 - 2 * sideMask);
      }

      const finalAlpha = Math.round(inkAlpha * bottomMask * sideMask * 255);
      // Pure obsidian ink color matching site typography (#0B0B0C)
      d[i] = 11;
      d[i + 1] = 11;
      d[i + 2] = 12;
      d[i + 3] = finalAlpha;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return off;
}

export const BlackPixelPortrait: React.FC = () => {
  const [mode, setMode] = useState<PortraitMode>('halftone');
  const outerWrapRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: outerWrapRef,
    offset: ['start start', 'end start'],
  });
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const portraitScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const halftoneCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const transparentHalftoneRef = useRef<HTMLCanvasElement | null>(null);
  const tileGridRef = useRef<TileGridState | null>(null);
  const halftoneDisplayRef = useRef<HTMLCanvasElement | null>(null);
  const halftoneRafRef = useRef<number | null>(null);
  const halftoneDirtyRef = useRef(true);
  const halftoneBurstRef = useRef(0);
  const rippleRef = useRef<RippleWave[]>([]);
  const [halftoneReady, setHalftoneReady] = useState(false);

  const pointerRef = useRef<{
    x: number;
    y: number;
    prevX: number;
    prevY: number;
    vx: number;
    vy: number;
    active: boolean;
  }>({
    x: -9999,
    y: -9999,
    prevX: -9999,
    prevY: -9999,
    vx: 0,
    vy: 0,
    active: false,
  });

  // Interactive Pixel Grid mode state (sampled from transparent Photoroom cutout)
  const pixelCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<PixelParticle[]>([]);
  const pixelRafRef = useRef<number | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dimsRef = useRef<{ w: number; h: number }>({ w: 460, h: 460 });
  const pixelDirtyRef = useRef(true);
  const pixelBurstRef = useRef(0);
  const [pixelReady, setPixelReady] = useState(false);
  const [pixelCount, setPixelCount] = useState(0);

  // Load and strip background from the crisp halftone portrait once on mount
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = PROFILE.halftonePortraitUrl;
    img.onload = () => {
      if (cancelled) return;
      const transparent = buildTransparentHalftoneCanvas(img, 760);
      if (!transparent) return;
      transparentHalftoneRef.current = transparent;
      setHalftoneReady(true);
    };
    return () => {
      cancelled = true;
    };
  }, []);

  // Build crisp display-scaled source canvas + tile displacement grid whenever stage resizes
  const buildTileGrid = useCallback((w: number, h: number) => {
    const src = transparentHalftoneRef.current;
    if (!src) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayOff = document.createElement('canvas');
    displayOff.width = Math.max(1, Math.round(w * dpr));
    displayOff.height = Math.max(1, Math.round(h * dpr));
    const dCtx = displayOff.getContext('2d', { willReadFrequently: true });
    if (!dCtx) return;

    dCtx.imageSmoothingEnabled = true;
    dCtx.imageSmoothingQuality = 'high';
    dCtx.drawImage(src, 0, 0, displayOff.width, displayOff.height);
    halftoneDisplayRef.current = displayOff;

    const cell = w >= 420 ? 5 : 4;
    const cols = Math.ceil(w / cell);
    const rows = Math.ceil(h / cell);
    const total = cols * rows;

    const ox = new Float32Array(total);
    const oy = new Float32Array(total);
    const x = new Float32Array(total);
    const y = new Float32Array(total);
    const vx = new Float32Array(total);
    const vy = new Float32Array(total);
    const hasInk = new Uint8Array(total);
    const active = new Uint8Array(total);

    // Inspect pixel alpha at display resolution to mark which tiles contain ink
    const sampleData = dCtx.getImageData(0, 0, displayOff.width, displayOff.height).data;
    const dw = displayOff.width;
    const dh = displayOff.height;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const bx = c * cell;
        const by = r * cell;
        ox[idx] = bx;
        oy[idx] = by;
        x[idx] = bx;
        y[idx] = by;

        const px0 = Math.floor(bx * dpr);
        const py0 = Math.floor(by * dpr);
        const px1 = Math.min(dw - 1, Math.ceil((bx + cell) * dpr));
        const py1 = Math.min(dh - 1, Math.ceil((by + cell) * dpr));

        let found = 0;
        const stride = Math.max(1, Math.floor((px1 - px0) / 3));
        for (let py = py0; py <= py1 && !found; py += stride) {
          const rowOff = py * dw;
          for (let px = px0; px <= px1; px += stride) {
            if (sampleData[(rowOff + px) * 4 + 3] > 28) {
              found = 1;
              break;
            }
          }
        }
        hasInk[idx] = found;
      }
    }

    tileGridRef.current = { cols, rows, cell, ox, oy, x, y, vx, vy, hasInk, active };
    halftoneDirtyRef.current = true;
  }, []);

  // Main interactive loop for Halftone mode:
  // Razor-sharp full-res transparent halftone portrait at rest; moving cursor physically
  // pushes/shifts the halftone ink pixels aside along the cursor path & springs smoothly back!
  useEffect(() => {
    if (mode !== 'halftone' || !halftoneReady) return;
    const canvas = halftoneCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(260, Math.round(stage.clientWidth));
      const h = Math.max(260, Math.round(stage.clientHeight));
      dimsRef.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTileGrid(w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      window.removeEventListener('resize', resize);
      return;
    }

    const render = () => {
      const grid = tileGridRef.current;
      const displaySrc = halftoneDisplayRef.current;
      const waves = rippleRef.current;
      const ptr = pointerRef.current;
      const bursting = halftoneBurstRef.current > 0;

      if (!grid || !displaySrc) {
        halftoneRafRef.current = window.requestAnimationFrame(render);
        return;
      }

      if (!halftoneDirtyRef.current && !ptr.active && !bursting && waves.length === 0) {
        halftoneRafRef.current = window.requestAnimationFrame(render);
        return;
      }

      const { w, h } = dimsRef.current;
      const dpr = displaySrc.width / w;

      // Decay cursor sweep velocity smoothly
      ptr.vx *= 0.8;
      ptr.vy *= 0.8;

      if (bursting) halftoneBurstRef.current -= 1;

      const { cols, rows, cell, ox, oy, x, y, vx, vy, hasInk, active } = grid;
      const pushRadius = 92;
      const pushRadiusSq = pushRadius * pushRadius;
      const maxDisp = bursting ? 68 : 48;
      const maxDispSq = maxDisp * maxDisp;
      const springK = bursting ? 0.065 : 0.135;
      const damping = bursting ? 0.82 : 0.77;
      const halfCell = cell * 0.5;

      let movingCount = 0;

      if (!prefersReduced) {
        // Wake up tiles inside cursor influence circle so idle areas stay untouched
        if (ptr.active) {
          const c0 = Math.max(0, Math.floor((ptr.x - pushRadius) / cell));
          const c1 = Math.min(cols - 1, Math.ceil((ptr.x + pushRadius) / cell));
          const r0 = Math.max(0, Math.floor((ptr.y - pushRadius) / cell));
          const r1 = Math.min(rows - 1, Math.ceil((ptr.y + pushRadius) / cell));

          for (let r = r0; r <= r1; r++) {
            const rowIdx = r * cols;
            for (let c = c0; c <= c1; c++) {
              const i = rowIdx + c;
              if (!hasInk[i]) continue;
              const cx = x[i] + halfCell;
              const cy = y[i] + halfCell;
              const dx = cx - ptr.x;
              const dy = cy - ptr.y;
              const dSq = dx * dx + dy * dy;
              if (dSq < pushRadiusSq && dSq > 0.25) {
                const dist = Math.sqrt(dSq);
                const f = 1 - dist / pushRadius;
                const radialPush = f * f * 10.5;
                // Push radially away + nudge gently in cursor sweep direction for tactile side-shift
                vx[i] += (dx / dist) * radialPush + ptr.vx * f * 0.26;
                vy[i] += (dy / dist) * radialPush + ptr.vy * f * 0.26;
                active[i] = 1;
              }
            }
          }
        }

        // Spring physics for active moving tiles only
        const total = cols * rows;
        for (let i = 0; i < total; i++) {
          if (!active[i]) continue;

          vx[i] = (vx[i] + (ox[i] - x[i]) * springK) * damping;
          vy[i] = (vy[i] + (oy[i] - y[i]) * springK) * damping;
          x[i] += vx[i];
          y[i] += vy[i];

          const dx = x[i] - ox[i];
          const dy = y[i] - oy[i];
          const oSq = dx * dx + dy * dy;
          if (oSq > maxDispSq) {
            const s = maxDisp / Math.sqrt(oSq);
            x[i] = ox[i] + dx * s;
            y[i] = oy[i] + dy * s;
            vx[i] *= 0.52;
            vy[i] *= 0.52;
          }

          if (
            !bursting &&
            Math.abs(x[i] - ox[i]) < 0.22 &&
            Math.abs(y[i] - oy[i]) < 0.22 &&
            Math.abs(vx[i]) < 0.15 &&
            Math.abs(vy[i]) < 0.15
          ) {
            x[i] = ox[i];
            y[i] = oy[i];
            vx[i] = 0;
            vy[i] = 0;
            active[i] = 0;
          } else {
            movingCount++;
          }
        }
      }

      // 1. Clear & blit razor-sharp full-resolution transparent halftone base
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(displaySrc, 0, 0, w, h);

      // 2. If any pixels are pushed aside: erase home slots first, then draw shifted ink tiles
      if (movingCount > 0) {
        const total = cols * rows;
        const pad = 0.65;
        const clearSize = cell + pad * 2;
        for (let i = 0; i < total; i++) {
          if (!active[i]) continue;
          ctx.clearRect(ox[i] - pad, oy[i] - pad, clearSize, clearSize);
        }

        const srcCell = cell * dpr;
        const maxSw = displaySrc.width;
        const maxSh = displaySrc.height;
        for (let i = 0; i < total; i++) {
          if (!active[i]) continue;
          const sx = ox[i] * dpr;
          const sy = oy[i] * dpr;
          const sw = Math.min(srcCell, maxSw - sx);
          const sh = Math.min(srcCell, maxSh - sy);
          if (sw <= 0 || sh <= 0) continue;
          ctx.drawImage(displaySrc, sx, sy, sw, sh, x[i], y[i], sw / dpr, sh / dpr);
        }
      }

      // 3. Subtle expanding hairline ripple ring on click/pulse
      for (let i = waves.length - 1; i >= 0; i--) {
        const wave = waves[i];
        wave.r += 5.2;
        wave.alpha *= 0.92;
        if (wave.alpha < 0.02) {
          waves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(11, 11, 12, ${wave.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      halftoneDirtyRef.current = movingCount > 0 || ptr.active || bursting || waves.length > 0;
      halftoneRafRef.current = window.requestAnimationFrame(render);
    };

    halftoneDirtyRef.current = true;
    halftoneRafRef.current = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (halftoneRafRef.current !== null) window.cancelAnimationFrame(halftoneRafRef.current);
    };
  }, [mode, halftoneReady, buildTileGrid]);

  // Build interactive canvas pixel grid on demand when user chooses "Interactive Pixels" mode
  const populatePixelGrid = useCallback((displayW: number, displayH: number) => {
    const src = maskCanvasRef.current;
    if (!src) return;
    const ctx = src.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const sw = src.width;
    const sh = src.height;
    const data = ctx.getImageData(0, 0, sw, sh).data;
    const step = 3.4;

    const fitSize = Math.min(displayW * 0.96, displayH * 0.99);
    const offsetX = Math.round((displayW - fitSize) / 2);
    const offsetY = Math.round(displayH - fitSize);

    const next: PixelParticle[] = [];
    for (let gy = 0; gy < fitSize; gy += step) {
      for (let gx = 0; gx < fitSize; gx += step) {
        const sx = Math.min(sw - 1, Math.max(0, Math.round((gx / fitSize) * (sw - 1))));
        const sy = Math.min(sh - 1, Math.max(0, Math.round((gy / fitSize) * (sh - 1))));
        const p = (sy * sw + sx) * 4;
        const a = data[p + 3] / 255;
        if (a < 0.45) continue;

        const lum = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255;
        const darkness = Math.min(1, Math.max(0, Math.pow(1 - lum, 0.96) * 1.15));
        if (darkness < 0.08) continue;

        const size = Math.max(1.5, step * Math.min(1.02, 0.48 + darkness * 0.54));
        const bx = offsetX + Math.round(gx * 2) / 2;
        const by = offsetY + Math.round(gy * 2) / 2;

        next.push({
          baseX: bx,
          baseY: by,
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          size,
          alpha: Math.min(1, (0.45 + darkness * 0.55) * a),
        });
      }
    }
    particlesRef.current = next;
    setPixelCount(next.length);
    pixelDirtyRef.current = true;
  }, []);

  // Lazily prepare transparent cutout image for Interactive Pixels mode
  useEffect(() => {
    if (mode !== 'pixels' || maskCanvasRef.current) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = PROFILE.cutoutPortraitUrl;
    img.onload = () => {
      const s = 320;
      const off = document.createElement('canvas');
      off.width = s;
      off.height = s;
      const ctx = off.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, s, s);
      maskCanvasRef.current = off;
      setPixelReady(true);
    };
  }, [mode]);

  useEffect(() => {
    if (mode !== 'pixels' || !pixelReady) return;
    const canvas = pixelCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(260, Math.round(stage.clientWidth));
      const h = Math.max(260, Math.round(stage.clientHeight));
      dimsRef.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populatePixelGrid(w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      window.removeEventListener('resize', resize);
      return;
    }

    const render = () => {
      const particles = particlesRef.current;
      const ptr = pointerRef.current;
      const bursting = pixelBurstRef.current > 0;
      if (!pixelDirtyRef.current && !ptr.active && !bursting) {
        pixelRafRef.current = window.requestAnimationFrame(render);
        return;
      }

      const { w, h } = dimsRef.current;
      ctx.clearRect(0, 0, w, h);

      ptr.vx *= 0.8;
      ptr.vy *= 0.8;
      if (bursting) pixelBurstRef.current -= 1;

      const rad = 84;
      const radSq = rad * rad;
      const maxDisp = bursting ? 58 : 42;
      const maxDispSq = maxDisp * maxDisp;
      const springK = bursting ? 0.055 : 0.145;
      const damping = bursting ? 0.83 : 0.76;
      let moving = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (ptr.active) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < radSq && dSq > 0.25) {
            const dist = Math.sqrt(dSq);
            const f = 1 - dist / rad;
            const push = f * f * 9.5;
            p.vx += (dx / dist) * push + ptr.vx * f * 0.22;
            p.vy += (dy / dist) * push + ptr.vy * f * 0.22;
            moving = true;
          }
        }

        p.vx = (p.vx + (p.baseX - p.x) * springK) * damping;
        p.vy = (p.vy + (p.baseY - p.y) * springK) * damping;
        p.x += p.vx;
        p.y += p.vy;

        const ox = p.x - p.baseX;
        const oy = p.y - p.baseY;
        const oSq = ox * ox + oy * oy;
        if (oSq > maxDispSq) {
          const scale = maxDisp / Math.sqrt(oSq);
          p.x = p.baseX + ox * scale;
          p.y = p.baseY + oy * scale;
          p.vx *= 0.55;
          p.vy *= 0.55;
        }

        if (
          !bursting &&
          Math.abs(p.x - p.baseX) < 0.18 &&
          Math.abs(p.y - p.baseY) < 0.18 &&
          Math.abs(p.vx) < 0.12 &&
          Math.abs(p.vy) < 0.12
        ) {
          p.x = p.baseX;
          p.y = p.baseY;
          p.vx = 0;
          p.vy = 0;
        } else {
          moving = true;
        }

        ctx.fillStyle = `rgba(11, 11, 12, ${p.alpha})`;
        ctx.fillRect(
          Math.round((p.x - p.size * 0.5) * 2) / 2,
          Math.round((p.y - p.size * 0.5) * 2) / 2,
          p.size,
          p.size
        );
      }

      pixelDirtyRef.current = moving || bursting || ptr.active;
      pixelRafRef.current = window.requestAnimationFrame(render);
    };

    pixelDirtyRef.current = true;
    pixelRafRef.current = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', resize);
      if (pixelRafRef.current !== null) window.cancelAnimationFrame(pixelRafRef.current);
    };
  }, [mode, pixelReady, populatePixelGrid]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ptr = pointerRef.current;

    if (ptr.active && ptr.prevX > -9000) {
      ptr.vx = Math.max(-28, Math.min(28, x - ptr.prevX));
      ptr.vy = Math.max(-28, Math.min(28, y - ptr.prevY));
    } else {
      ptr.vx = 0;
      ptr.vy = 0;
    }
    ptr.prevX = x;
    ptr.prevY = y;
    ptr.x = x;
    ptr.y = y;
    ptr.active = true;

    halftoneDirtyRef.current = true;
    pixelDirtyRef.current = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.prevX = -9999;
    pointerRef.current.prevY = -9999;
    pointerRef.current.vx = 0;
    pointerRef.current.vy = 0;
    halftoneDirtyRef.current = true;
    pixelDirtyRef.current = true;
  };

  const triggerPulse = (cx?: number, cy?: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const x = cx ?? stage.clientWidth * 0.5;
    const y = cy ?? stage.clientHeight * 0.42;

    if (mode === 'halftone' && tileGridRef.current) {
      const grid = tileGridRef.current;
      const { cols, rows, cell, ox, oy, vx, vy, hasInk, active } = grid;
      halftoneBurstRef.current = 20;
      halftoneDirtyRef.current = true;
      rippleRef.current.push({ x, y, r: 10, alpha: 0.42 });

      const blastRadius = 210;
      const blastSq = blastRadius * blastRadius;
      const half = cell * 0.5;
      for (let i = 0; i < cols * rows; i++) {
        if (!hasInk[i]) continue;
        const dx = ox[i] + half - x;
        const dy = oy[i] + half - y;
        const dSq = dx * dx + dy * dy;
        if (dSq < blastSq && dSq > 0.5) {
          const dist = Math.sqrt(dSq);
          const f = 1 - dist / blastRadius;
          const strength = 5 + f * 12;
          vx[i] += (dx / dist) * strength;
          vy[i] += (dy / dist) * strength;
          active[i] = 1;
        }
      }
    } else if (mode === 'pixels') {
      pixelBurstRef.current = 20;
      pixelDirtyRef.current = true;
      for (const p of particlesRef.current) {
        const dx = p.baseX - x;
        const dy = p.baseY - y;
        const angle = Math.atan2(dy, dx);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const strength = 5.5 + (1 - Math.min(dist, 240) / 240) * 6;
        p.vx += Math.cos(angle) * strength;
        p.vy += Math.sin(angle) * strength;
      }
    }
  };

  return (
    <div ref={outerWrapRef} className="relative flex flex-col items-center w-full">
      {/* Creative, gallery-grade portrait stage with hairline orbital halo & scroll depth */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ y: portraitScrollY, scale: portraitScrollScale }}
        className="relative flex items-center justify-center w-[min(86vw,380px)] sm:w-[440px] lg:w-[min(56vh,510px)] aspect-square will-change-transform"
      >
        {/* Soft monochrome halo behind head silhouette so face pops on #F7F7F5 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10%] rounded-full bg-white/80 blur-2xl"
        />

        {/* Delicate rotating orbital compass ring (subtle editorial depth, zero box edge) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-black/[0.11] orbit-ring"
          style={{ animationDuration: '68s' }}
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#0B0B0C]/60" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-black/30" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[9%] rounded-full border border-black/[0.06]"
        />

        {/* Truly transparent, borderless interactive canvas sitting straight on #F7F7F5 */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={(e) => {
            const rect = stageRef.current?.getBoundingClientRect();
            if (!rect) return;
            triggerPulse(e.clientX - rect.left, e.clientY - rect.top);
          }}
          className="relative z-10 w-full h-full cursor-crosshair select-none touch-pan-y flex items-end justify-center bg-transparent"
          aria-label="Background-free interactive halftone portrait of Abhishek Kumar. Move cursor across it to push pixels aside."
        >
          {mode === 'halftone' && (
            <div className="relative w-full h-full flex items-end justify-center bg-transparent">
              <canvas
                ref={halftoneCanvasRef}
                className="w-full h-full block bg-transparent"
              />
              {!halftoneReady && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border-2 border-black/15 border-t-[#0B0B0C] animate-spin" />
                </div>
              )}
            </div>
          )}

          {mode === 'pixels' && (
            <div className="relative w-full h-full flex items-end justify-center bg-transparent">
              <canvas ref={pixelCanvasRef} className="w-full h-full block bg-transparent" />
              {!pixelReady && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border-2 border-black/15 border-t-[#0B0B0C] animate-spin" />
                </div>
              )}
            </div>
          )}

          {mode === 'original' && (
            <img
              src={PROFILE.cutoutPortraitUrl}
              alt="Abhishek Kumar original portrait"
              className="w-[96%] h-[98%] object-contain object-bottom drop-shadow-sm select-none pointer-events-none"
            />
          )}
        </div>
      </motion.div>

      {/* Minimal, tactile 3D mode controls */}
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/[0.05]">
          <button
            type="button"
            onClick={() => setMode('halftone')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'halftone'
                ? 'btn-3d-light text-[#0B0B0C]'
                : 'text-zinc-600 hover:text-[#0B0B0C]'
            }`}
          >
            <ScanFace className="w-3.5 h-3.5" />
            Halftone
          </button>
          <button
            type="button"
            onClick={() => setMode('pixels')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'pixels'
                ? 'btn-3d-light text-[#0B0B0C]'
                : 'text-zinc-600 hover:text-[#0B0B0C]'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            Interactive Pixels
          </button>
          <button
            type="button"
            onClick={() => setMode('original')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'original'
                ? 'btn-3d-light text-[#0B0B0C]'
                : 'text-zinc-600 hover:text-[#0B0B0C]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Original
          </button>
        </div>

        {mode !== 'original' && (
          <button
            type="button"
            onClick={() => triggerPulse()}
            className="btn-3d-dark inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3 h-3" />
            Ripple
          </button>
        )}
      </div>

      <p className="mt-1.5 text-[11px] text-zinc-500 text-center tabular-nums">
        {mode === 'halftone'
          ? 'Move cursor across portrait to push pixels aside · click to ripple'
          : mode === 'pixels'
          ? `Move cursor to push pixels aside · ${pixelCount > 0 ? `${pixelCount.toLocaleString()} crisp dots` : 'Loading'}`
          : 'Original cutout portrait · Amity University Patna'}
      </p>
    </div>
  );
};
