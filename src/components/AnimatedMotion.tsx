import React, { useState, useEffect, useId, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Sun,
  Moon,
  Monitor,
  Bell,
  BellOff,
  Keyboard,
  ShieldCheck,
  Trash2,
  LogOut,
  LogIn,
  Eye,
  Sparkles,
  Layers,
  CheckCircle2,
  Sliders,
  Smartphone,
  Download,
  Clock,
  Star,
  Cpu,
} from 'lucide-react';
import type { StudioAuthUser } from '../contexts/AuthContext';
import type { StudioPlatformMode, ThemeMode } from '../utils/platformRuntime';

/**
 * Brand-New Flagship Animated FileWorks Emblem SVG
 * Sculpted non-letter geometric interlocking prism chevrons + chamfered folio depth + emerald-sky core.
 * Harmonized strictly to FileWorks' obsidian-cobalt, sky, indigo, and emerald theme palette.
 */
export const FileWorksLogo: React.FC<{
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  animateEntrance?: boolean;
  isLoading?: boolean;
  className?: string;
}> = ({ size = 'sm', animateEntrance = false, isLoading = false, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const dims =
    size === 'xl'
      ? 'w-14 h-14 rounded-[18px]'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl'
      : size === 'md'
      ? 'w-10 h-10 rounded-[13px]'
      : size === 'xs'
      ? 'w-6 h-6 rounded-lg'
      : 'w-8 h-8 rounded-xl';

  return (
    <motion.span
      initial={animateEntrance ? { opacity: 0, scale: 0.78, y: 6 } : false}
      animate={
        isLoading
          ? { opacity: 1, scale: [1, 1.055, 1], y: 0 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      transition={
        isLoading
          ? { repeat: Infinity, duration: 1.6, ease: 'easeInOut' }
          : { type: 'spring', stiffness: 420, damping: 26 }
      }
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      className={`relative isolate ${dims} inline-flex items-center justify-center shrink-0 overflow-hidden shadow-sm ring-1 ring-blue-500/25 dark:ring-blue-400/25 select-none group ${className}`}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full pointer-events-none"
        aria-label="FileWorks Logo"
      >
        <defs>
          <linearGradient id={`fw-bg-${uid}`} x1="3" y1="3" x2="45" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#070D1D" />
            <stop offset="52%" stopColor="#172E6E" />
            <stop offset="100%" stopColor="#3730A3" />
          </linearGradient>
          <radialGradient
            id={`fw-glow-${uid}`}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(14 10) rotate(48) scale(39)"
          >
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.54" />
            <stop offset="54%" stopColor="#4F46E5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#070D1D" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id={`fw-em-glow-${uid}`}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(33 35) rotate(45) scale(23)"
          >
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`fw-rim-${uid}`} x1="5" y1="3" x2="43" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="46%" stopColor="#93C5FD" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.60" />
          </linearGradient>
          <linearGradient id={`fw-top-sheen-${uid}`} x1="10" y1="4" x2="38" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`fw-blade-a-${uid}`} x1="12" y1="10" x2="31" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <linearGradient id={`fw-blade-b-${uid}`} x1="16" y1="23" x2="36" y2="39" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="58%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
          <linearGradient id={`fw-core-${uid}`} x1="20" y1="20" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="52%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        <rect x="1.75" y="1.75" width="44.5" height="44.5" rx="12.5" fill={`url(#fw-bg-${uid})`} />
        <rect x="1.75" y="1.75" width="44.5" height="44.5" rx="12.5" fill={`url(#fw-glow-${uid})`} />
        <rect x="1.75" y="1.75" width="44.5" height="44.5" rx="12.5" fill={`url(#fw-em-glow-${uid})`} />

        <motion.rect
          x="1.75"
          y="1.75"
          width="44.5"
          height="44.5"
          rx="12.5"
          stroke={`url(#fw-rim-${uid})`}
          strokeWidth="1.35"
          initial={animateEntrance ? { pathLength: 0, opacity: 0.4 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Architectural Chamfered Folio Glass Plane (Top-Right Fold Bevel, Zero Letters) */}
        <motion.g
          style={{ transformOrigin: '24px 24px' }}
          initial={animateEntrance ? { scale: 0.84, opacity: 0 } : false}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: animateEntrance ? 0.08 : 0 }}
        >
          <path
            d="M 15.8 11.2 H 29.8 L 36.8 18.2 V 32.2 C 36.8 34.74 34.74 36.8 32.2 36.8 H 15.8 C 13.26 36.8 11.2 34.74 11.2 32.2 V 15.8 C 11.2 13.26 13.26 11.2 15.8 11.2 Z"
            fill="#93C5FD"
            fillOpacity="0.11"
            stroke="#BAE6FD"
            strokeOpacity="0.26"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <path
            d="M 29.8 11.2 V 15.8 C 29.8 17.12 30.88 18.2 32.2 18.2 H 36.8"
            stroke="#BAE6FD"
            strokeOpacity="0.34"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Upper-Left Luminous Prism Chevron (Zero Letters) */}
        <motion.path
          d="M 24 9.0 L 32.2 17.2 L 28.0 21.4 L 24 17.4 L 15.6 25.8 L 11.4 21.6 Z"
          fill={`url(#fw-blade-a-${uid})`}
          stroke="#FFFFFF"
          strokeOpacity="0.44"
          strokeWidth="0.4"
          strokeLinejoin="round"
          className="transition-transform duration-300 group-hover:-translate-x-[0.65px] group-hover:-translate-y-[0.65px]"
          initial={animateEntrance ? { opacity: 0, x: -3.5, y: -3.5 } : false}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 26, delay: animateEntrance ? 0.14 : 0 }}
        />

        {/* Lower-Right Kinetic Sky-Indigo Prism Chevron */}
        <motion.path
          d="M 24 39.0 L 15.8 30.8 L 20.0 26.6 L 24 30.6 L 32.4 22.2 L 36.6 26.4 Z"
          fill={`url(#fw-blade-b-${uid})`}
          stroke="#E0F2FE"
          strokeOpacity="0.32"
          strokeWidth="0.4"
          strokeLinejoin="round"
          className="transition-transform duration-300 group-hover:translate-x-[0.65px] group-hover:translate-y-[0.65px]"
          initial={animateEntrance ? { opacity: 0, x: 3.5, y: 3.5 } : false}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 26, delay: animateEntrance ? 0.2 : 0 }}
        />

        {/* Center Faceted Optical Core Diamond */}
        <motion.path
          d="M 24 19.6 L 28.4 24 L 24 28.4 L 19.6 24 Z"
          fill={`url(#fw-core-${uid})`}
          stroke="#FFFFFF"
          strokeOpacity="0.7"
          strokeWidth="0.45"
          strokeLinejoin="round"
          style={{ transformOrigin: '24px 24px' }}
          className="transition-transform duration-500 ease-out group-hover:rotate-90"
          initial={animateEntrance ? { scale: 0.25, rotate: -45, opacity: 0 } : false}
          animate={
            isLoading
              ? { scale: [1, 1.18, 1], opacity: [0.88, 1, 0.88], rotate: [0, 90, 180] }
              : { scale: 1, rotate: 0, opacity: 1 }
          }
          transition={
            isLoading
              ? { repeat: Infinity, duration: 1.9, ease: 'easeInOut' }
              : { type: 'spring', stiffness: 460, damping: 22, delay: animateEntrance ? 0.28 : 0 }
          }
        />

        {/* Curved Upper Specular Liquid Glass Rim Highlight */}
        <path
          d="M 9.5 6.8 C 11.0 4.6 13.4 3.5 16.8 3.5 H 31.2 C 34.6 3.5 37.0 4.6 38.5 6.8"
          stroke={`url(#fw-top-sheen-${uid})`}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </svg>

      {/* Subtle Periodic Liquid Glass Sheen Sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full animate-[shimmer-sweep_5.5s_ease-in-out_infinite] group-hover:animate-[shimmer-sweep_0.85s_ease-out]"
      />
    </motion.span>
  );
};

/**
 * Part 2B: 3-Way Liquid Glass Magnifying Bubble Theme Switch (Light / Dark / System)
 * Renders either locked in a fixed top-right position (never scrolls away) or inline/compact in Sidebar & Settings.
 */
export const LiquidThemeBubbleSwitch: React.FC<{
  themeMode: ThemeMode;
  onChangeThemeMode: (next: ThemeMode) => void;
  variant?: 'fixed' | 'inline' | 'compact';
  showLabels?: boolean;
  layoutId?: string;
  testIdPrefix?: string;
  className?: string;
}> = ({
  themeMode,
  onChangeThemeMode,
  variant = 'fixed',
  showLabels = false,
  layoutId,
  testIdPrefix = 'theme-bubble',
  className = '',
}) => {
  const autoId = useId();
  const resolvedLayoutId = layoutId || `liquid-theme-bubble-${autoId}`;

  const modes: {
    id: ThemeMode;
    label: string;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'light', label: 'Light', title: 'Daylight Light Theme', icon: Sun },
    { id: 'dark', label: 'Dark', title: 'Obsidian Dark Theme', icon: Moon },
    { id: 'system', label: 'System', title: 'Follow OS Appearance', icon: Monitor },
  ];

  const containerClass =
    variant === 'fixed'
      ? 'fixed right-3.5 sm:right-5 z-[95] inline-flex items-center gap-0.5 p-1 rounded-full glass-panel border border-slate-200/85 dark:border-slate-700/75 shadow-xl'
      : variant === 'inline'
      ? 'relative grid grid-cols-3 gap-1 p-1 rounded-full glass-well border border-slate-200/75 dark:border-slate-700/75 w-full'
      : 'relative inline-flex items-center gap-0.5 p-1 rounded-full glass-well border border-slate-200/75 dark:border-slate-700/75';

  return (
    <div
      role="group"
      aria-label="Studio theme mode"
      style={variant === 'fixed' ? { top: 'max(0.85rem, env(safe-area-inset-top))' } : undefined}
      className={`${containerClass} ${className}`}
      data-testid={`${testIdPrefix}-group`}
    >
      {modes.map((m) => {
        const isActive = themeMode === m.id;
        const IconComp = m.icon;
        return (
          <button
            key={m.id}
            type="button"
            title={m.title}
            aria-label={m.title}
            aria-pressed={isActive}
            data-testid={`${testIdPrefix}-${m.id}`}
            onClick={() => onChangeThemeMode(m.id)}
            className={`relative isolate ${
              variant === 'inline'
                ? 'py-1.5 px-2'
                : variant === 'compact'
                ? 'h-7 px-2'
                : 'h-7.5 px-2.5'
            } rounded-full flex items-center justify-center gap-1.5 text-[11px] font-semibold transition-colors z-10 cursor-pointer ${
              isActive
                ? 'text-blue-700 dark:text-blue-50 font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                key="theme-bubble-pill"
                layoutId={resolvedLayoutId}
                initial={false}
                animate={{ scaleX: [1, 1.12, 1], scaleY: [1, 0.92, 1] }}
                transition={{
                  layout: { type: 'spring', stiffness: 480, damping: 30, mass: 0.78 },
                  scaleX: { duration: 0.28, ease: 'easeOut' },
                  scaleY: { duration: 0.28, ease: 'easeOut' },
                }}
                className={`absolute ${
                  variant === 'inline' ? '-inset-y-1 inset-x-0' : '-inset-y-1.5 -inset-x-0.5'
                } rounded-full liquid-magnifying-bubble -z-10 pointer-events-none overflow-hidden`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0.5 left-1.5 right-1.5 h-1.5 rounded-full bg-white/75 dark:bg-white/25"
                />
              </motion.span>
            )}
            <IconComp
              className={`w-3.5 h-3.5 shrink-0 pointer-events-none transition-transform duration-200 ${
                isActive ? 'scale-110' : ''
              } ${
                m.id === 'light'
                  ? isActive
                    ? 'text-amber-500 dark:text-amber-300'
                    : ''
                  : m.id === 'dark'
                  ? isActive
                    ? 'text-indigo-600 dark:text-blue-200'
                    : ''
                  : isActive
                  ? 'text-blue-600 dark:text-sky-300'
                  : ''
              }`}
            />
            {showLabels && <span className="whitespace-nowrap pointer-events-none">{m.label}</span>}
          </button>
        );
      })}
    </div>
  );
};

export interface LiquidGlassDockTab<T extends string = string> {
  id: T;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  compactLabel?: string;
  fullLabel?: string;
  pillClass: string;
  activeTextClass: string;
}

/**
 * Part 2D: Bottom / Header Studio Navigation Dock
 * Preserves existing Name Pill tap/active animation 100%, and adds Fast-Slide / Scrub
 * "Glass Dock" Cosine Magnification Wave + Floating Liquid Glass Tooltip Label Pill.
 */
export const LiquidGlassDock = <T extends string>({
  tabs,
  activeId,
  onSelect,
  mode,
  layoutId,
}: {
  tabs: readonly LiquidGlassDockTab<T>[];
  activeId: T;
  onSelect: (id: T) => void;
  mode: 'mobile' | 'desktop';
  layoutId: string;
}) => {
  const dockRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const touchStartXRef = useRef<number | null>(null);
  const isScrubbingRef = useRef<boolean>(false);
  const desktopOriginXRef = useRef<number | null>(null);
  const lastMoveRef = useRef<{ x: number; ts: number }>({ x: 0, ts: 0 });
  const rapidDistanceRef = useRef<number>(0);
  const crossedIdsRef = useRef<Set<string>>(new Set());
  const scrubActiveRef = useRef<boolean>(false);
  const suppressUntilRef = useRef<number>(0);
  const rafPendingRef = useRef<number | null>(null);
  const pendingClientXRef = useRef<number | null>(null);
  const idleHideTimerRef = useRef<number | null>(null);

  const [waveState, setWaveState] = useState<{
    pointerX: number;
    hoveredId: T;
    tooltipX: number;
    dockWidth: number;
  } | null>(null);

  const clearWaveAndTooltip = () => {
    if (rafPendingRef.current !== null) {
      window.cancelAnimationFrame(rafPendingRef.current);
      rafPendingRef.current = null;
    }
    if (idleHideTimerRef.current !== null) {
      window.clearTimeout(idleHideTimerRef.current);
      idleHideTimerRef.current = null;
    }
    pendingClientXRef.current = null;
    desktopOriginXRef.current = null;
    rapidDistanceRef.current = 0;
    crossedIdsRef.current.clear();
    scrubActiveRef.current = false;
    isScrubbingRef.current = false;
    setWaveState(null);
  };

  useEffect(() => {
    return () => {
      if (rafPendingRef.current !== null) window.cancelAnimationFrame(rafPendingRef.current);
      if (idleHideTimerRef.current !== null) window.clearTimeout(idleHideTimerRef.current);
    };
  }, []);

  const scheduleWaveUpdate = (clientX: number) => {
    pendingClientXRef.current = clientX;
    if (rafPendingRef.current !== null) return;
    rafPendingRef.current = window.requestAnimationFrame(() => {
      rafPendingRef.current = null;
      const cx = pendingClientXRef.current;
      if (cx === null || (!scrubActiveRef.current && !isScrubbingRef.current)) return;
      const next = computeWaveFromClientX(cx);
      if (next) {
        setWaveState((prev) => {
          if (
            prev &&
            prev.hoveredId === next.hoveredId &&
            Math.abs(prev.tooltipX - next.tooltipX) < 3 &&
            Math.abs(prev.pointerX - next.pointerX) < 3
          ) {
            return prev;
          }
          return next;
        });
      }
    });
  };

  const computeWaveFromClientX = (clientX: number) => {
    const dockEl = dockRef.current;
    if (!dockEl) return null;
    const dockRect = dockEl.getBoundingClientRect();
    const relX = clientX - dockRect.left;

    let closestId: T = activeId;
    let minDist = Infinity;
    let closestCenterX = relX;

    tabs.forEach((tab) => {
      const btn = itemRefs.current[tab.id];
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const center = r.left - dockRect.left + r.width / 2;
      const d = Math.abs(relX - center);
      if (d < minDist) {
        minDist = d;
        closestId = tab.id;
        closestCenterX = center;
      }
    });

    const edgePad = mode === 'mobile' ? 66 : 64;
    const clampedTooltipX = Math.max(edgePad, Math.min(dockRect.width - edgePad, closestCenterX));
    return {
      pointerX: relX,
      hoveredId: closestId,
      tooltipX: clampedTooltipX,
      dockWidth: dockRect.width,
    };
  };

  const getScrubMetrics = (tabId: T) => {
    if (!waveState || !dockRef.current) return { scale: 1, liftY: 0 };
    const btn = itemRefs.current[tabId];
    if (!btn) return { scale: 1, liftY: 0 };
    const dockRect = dockRef.current.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const center = btnRect.left - dockRect.left + btnRect.width / 2;
    const dist = Math.abs(waveState.pointerX - center);
    const radius = mode === 'mobile' ? 112 : 124;
    if (dist >= radius) return { scale: 1, liftY: 0 };
    const w = Math.pow(Math.cos((dist / radius) * (Math.PI / 2)), 2);
    return {
      scale: 1 + (mode === 'mobile' ? 0.3 : 0.14) * w,
      liftY: (mode === 'mobile' ? -6 : -2.5) * w,
    };
  };

  const hoveredTab = waveState ? tabs.find((t) => t.id === waveState.hoveredId) || null : null;

  return (
    <div
      ref={dockRef}
      onMouseDownCapture={() => {
        suppressUntilRef.current = Date.now() + 340;
        clearWaveAndTooltip();
      }}
      onClickCapture={() => {
        suppressUntilRef.current = Date.now() + 340;
        clearWaveAndTooltip();
      }}
      onMouseMove={(e) => {
        const now = performance.now();
        if (Date.now() < suppressUntilRef.current) return;
        const x = e.clientX;
        const prev = lastMoveRef.current;
        const dt = prev.ts > 0 ? now - prev.ts : 999;
        const stepDx = prev.ts > 0 ? Math.abs(x - prev.x) : 0;
        lastMoveRef.current = { x, ts: now };

        if (desktopOriginXRef.current === null || dt > 180) {
          desktopOriginXRef.current = x;
          rapidDistanceRef.current = 0;
          crossedIdsRef.current.clear();
          scrubActiveRef.current = false;
        } else {
          rapidDistanceRef.current += stepDx;
        }

        const candidate = computeWaveFromClientX(x);
        if (candidate) {
          crossedIdsRef.current.add(String(candidate.hoveredId));
        }

        const isMouseDragging = (e.buttons & 1) === 1 && Math.abs(x - (desktopOriginXRef.current ?? x)) >= 20;
        const isRapidMultiTabScrub =
          crossedIdsRef.current.size >= 2 &&
          rapidDistanceRef.current >= 24 &&
          Math.abs(x - (desktopOriginXRef.current ?? x)) >= 22;

        if (isMouseDragging || isRapidMultiTabScrub) {
          scrubActiveRef.current = true;
          scheduleWaveUpdate(x);
          if (idleHideTimerRef.current !== null) {
            window.clearTimeout(idleHideTimerRef.current);
          }
          idleHideTimerRef.current = window.setTimeout(() => {
            clearWaveAndTooltip();
          }, 420);
        }
      }}
      onMouseLeave={clearWaveAndTooltip}
      onTouchStart={(e) => {
        if (e.touches.length !== 1) return;
        touchStartXRef.current = e.touches[0].clientX;
        isScrubbingRef.current = false;
        scrubActiveRef.current = false;
        setWaveState(null);
      }}
      onTouchMove={(e) => {
        if (e.touches.length !== 1 || touchStartXRef.current === null) return;
        const x = e.touches[0].clientX;
        if (!isScrubbingRef.current && Math.abs(x - touchStartXRef.current) >= 22) {
          isScrubbingRef.current = true;
          scrubActiveRef.current = true;
        }
        if (isScrubbingRef.current) {
          scheduleWaveUpdate(x);
        }
      }}
      onTouchEnd={() => {
        if (isScrubbingRef.current && waveState?.hoveredId) {
          onSelect(waveState.hoveredId);
        }
        clearWaveAndTooltip();
      }}
      onTouchCancel={clearWaveAndTooltip}
      className={
        mode === 'mobile'
          ? 'relative flex items-center justify-between gap-1'
          : 'relative hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full glass-well text-[11px] xl:text-xs font-semibold border border-slate-200/60 dark:border-slate-800/70'
      }
    >
      {/* Floating Translucent Liquid Glass Scrub-Only Pill Label (Never Shown on Single Tap/Click) */}
      <AnimatePresence>
        {hoveredTab && (
          <motion.div
            key={`dock-tip-${mode}`}
            data-testid={`dock-scrub-tooltip-${mode}`}
            initial={{ opacity: 0, scale: 0.88, x: '-50%', y: mode === 'mobile' ? 6 : -6 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: '-50%',
              y: 0,
              left: waveState?.tooltipX ?? 0,
            }}
            exit={{ opacity: 0, scale: 0.88, x: '-50%', y: mode === 'mobile' ? 4 : -4 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-none absolute ${
              mode === 'mobile' ? 'bottom-[calc(100%+10px)]' : 'top-[calc(100%+9px)]'
            } z-50 px-3 py-1 rounded-full ${hoveredTab.pillClass} text-[11px] font-bold whitespace-nowrap shadow-lg`}
          >
            {hoveredTab.fullLabel || hoveredTab.label}
          </motion.div>
        )}
      </AnimatePresence>

      {tabs.map((tab) => {
        const IconComp = tab.icon;
        const isActive = activeId === tab.id;
        const { scale, liftY } = getScrubMetrics(tab.id);

        if (mode === 'mobile') {
          return (
            <motion.button
              key={tab.id}
              ref={(el) => {
                itemRefs.current[tab.id] = el;
              }}
              animate={{ scale, y: liftY }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              type="button"
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelect(tab.id)}
              className={`gpu-dock-item relative isolate h-10 rounded-full flex items-center justify-center text-xs transition-colors z-10 group shrink-0 origin-bottom ${
                isActive
                  ? `flex-[2.2] px-3 gap-1.5 ${tab.activeTextClass}`
                  : 'flex-1 px-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 440, damping: 32, mass: 0.8 }}
                  className={`absolute inset-0 rounded-full -z-10 pointer-events-none ${tab.pillClass}`}
                />
              )}
              <IconComp className="w-4 h-4 icon-spring shrink-0 pointer-events-none" />
              {isActive && (
                <motion.span
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="truncate leading-none whitespace-nowrap pointer-events-none"
                >
                  {tab.label}
                </motion.span>
              )}
            </motion.button>
          );
        }

        return (
          <motion.button
            key={tab.id}
            ref={(el) => {
              itemRefs.current[tab.id] = el;
            }}
            animate={{ scale, y: liftY }}
            transition={{ type: 'spring', stiffness: 480, damping: 30, mass: 0.78 }}
            type="button"
            onClick={() => onSelect(tab.id)}
            className={`relative isolate px-2.5 xl:px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 lg:gap-1.5 whitespace-nowrap shrink-0 z-10 group ${
              isActive
                ? tab.activeTextClass
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }}
                className={`absolute inset-0 rounded-full -z-10 pointer-events-none ${tab.pillClass}`}
              />
            )}
            <IconComp className="w-3.5 h-3.5 icon-spring shrink-0 pointer-events-none" />
            <span className="xl:hidden pointer-events-none">{tab.label}</span>
            <span className="hidden xl:inline 2xl:hidden pointer-events-none">
              {tab.compactLabel || tab.label}
            </span>
            <span className="hidden 2xl:inline pointer-events-none">
              {tab.fullLabel || tab.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};

/**
 * Refined Architectural Icon Container (Crisp hairline ring + responsive hover spring)
 */
export const AnimatedCircularIcon: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  tone?: 'blue' | 'indigo' | 'emerald' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  spinHalo?: boolean;
  pulse?: boolean;
}> = ({ icon: Icon, tone = 'blue', size = 'md' }) => {
  const toneStyles = {
    blue: 'bg-blue-500/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20',
    indigo: 'bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20',
    emerald: 'bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
    amber: 'bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20',
  }[tone];

  const sizeMap =
    size === 'lg'
      ? { box: 'w-12 h-12', icon: 'w-5.5 h-5.5' }
      : size === 'sm'
      ? { box: 'w-7.5 h-7.5', icon: 'w-3.5 h-3.5' }
      : { box: 'w-9 h-9', icon: 'w-4 h-4' };

  return (
    <span
      className={`relative ${sizeMap.box} rounded-xl ${toneStyles} flex items-center justify-center shrink-0 shadow-2xs circular-hover-pop`}
    >
      <Icon className={`${sizeMap.icon} icon-spring`} />
    </span>
  );
};

export const UserAvatarBadge: React.FC<{
  user: StudioAuthUser | null;
  isGuest: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}> = ({ user, isGuest, size = 'sm' }) => {
  const [imgError, setImgError] = useState(false);
  const initial = isGuest
    ? 'G'
    : (user?.displayName || user?.email || 'U').trim().charAt(0).toUpperCase();

  const dims =
    size === 'lg'
      ? 'w-11 h-11 text-sm'
      : size === 'md'
      ? 'w-9 h-9 text-xs'
      : size === 'xs'
      ? 'w-6 h-6 text-[10px]'
      : 'w-8 h-8 text-xs';

  const showImg = Boolean(!isGuest && user?.photoURL && !imgError);

  return (
    <span
      className={`relative ${dims} rounded-full overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 dark:from-blue-600 dark:to-indigo-600 text-white font-mono font-bold flex items-center justify-center shrink-0 ring-1 ring-slate-900/12 dark:ring-white/15 shadow-2xs`}
    >
      {showImg ? (
        <img
          src={user!.photoURL!}
          alt={user?.displayName || 'User avatar'}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{initial}</span>
      )}
    </span>
  );
};

export const AnimatedProcessingMeter: React.FC<{
  progress: number;
  label?: string;
  accent?: 'blue' | 'indigo' | 'emerald';
}> = ({ progress, label = 'Processing on-device in Web Worker engine...', accent = 'blue' }) => {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));
  const r = 15;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (clamped / 100) * circ;
  const strokeColor =
    accent === 'indigo' ? '#6366f1' : accent === 'emerald' ? '#10b981' : '#3b82f6';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2 }}
      className="p-3.5 glass-card glass-specular rounded-2xl space-y-2.5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 38 38" className="w-10 h-10 -rotate-90">
              <circle
                cx="19"
                cy="19"
                r={r}
                fill="none"
                stroke="rgba(148, 163, 184, 0.22)"
                strokeWidth="3"
              />
              <circle
                cx="19"
                cy="19"
                r={r}
                fill="none"
                stroke={strokeColor}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 180ms ease-out' }}
              />
            </svg>
            <Cpu className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400 absolute icon-spring" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
              {label}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Local Worker Thread · Zero Cloud Upload
            </div>
          </div>
        </div>
        <span className="font-mono text-xs font-bold tabular-nums px-2.5 py-1 rounded-full glass-well text-blue-600 dark:text-blue-300 shrink-0">
          {clamped}%
        </span>
      </div>
      <div className="w-full h-2 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 transition-all duration-150 rounded-full skeleton-shimmer"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </motion.div>
  );
};

export const StageSkeletonLoader: React.FC<{ title?: string }> = ({
  title = 'Preparing preview stage...',
}) => (
  <div className="w-full p-5 glass-card rounded-2xl space-y-4">
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-slate-200/80 dark:bg-slate-800 skeleton-shimmer" />
        <div className="space-y-1.5">
          <div className="h-3.5 w-40 rounded-lg bg-slate-200/80 dark:bg-slate-800 skeleton-shimmer" />
          <div className="h-2.5 w-24 rounded-lg bg-slate-200/60 dark:bg-slate-800/70 skeleton-shimmer" />
        </div>
      </div>
      <div className="text-[11px] font-mono text-slate-400">{title}</div>
    </div>
    <div className="h-36 w-full rounded-xl bg-slate-200/70 dark:bg-slate-800/70 skeleton-shimmer" />
  </div>
);

/**
 * Self-Drawing SVG Checkmark with subtle radial completion halo
 */
export const AnimatedSelfDrawCheckmark: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <span
    className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    <span className="completion-halo-burst" />
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className="relative z-10 overflow-visible"
    >
      <circle
        cx="14"
        cy="14"
        r="13"
        className="fill-emerald-500/15 stroke-emerald-500"
        strokeWidth="1.75"
      />
      <path
        d="M8.5 14.5L12.2 18.2L19.8 10.2"
        className="stroke-emerald-500 dark:stroke-emerald-400 svg-check-draw"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

/**
 * Part 1 #4: Morphing Primary Action Button
 * Idle -> compact Liquid Glass circular progress ring while running -> self-drawing checkmark Done state.
 */
export const MorphActionButton: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  isProcessing: boolean;
  progress: number;
  isDone?: boolean;
  label: string;
  accent?: 'blue' | 'indigo' | 'emerald';
  icon: React.ComponentType<{ className?: string }>;
  testId?: string;
  className?: string;
}> = ({
  onClick,
  disabled = false,
  isProcessing,
  progress,
  isDone = false,
  label,
  accent = 'blue',
  icon: Icon,
  testId,
  className = '',
}) => {
  const clamped = Math.max(8, Math.min(100, Math.round(progress)));
  const r = 7;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (clamped / 100) * circ;
  const accentBtn =
    accent === 'indigo'
      ? 'btn-accent-indigo'
      : accent === 'emerald'
      ? 'btn-accent-emerald'
      : 'btn-accent-blue';
  const glassPillTone =
    accent === 'indigo'
      ? 'liquid-glass-pill-indigo'
      : accent === 'emerald'
      ? 'liquid-glass-pill-emerald'
      : 'liquid-glass-pill-blue';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled || isProcessing}
      data-testid={testId}
      className={`relative isolate w-full py-2.5 px-4 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 whitespace-nowrap shrink-0 tactile-press group overflow-hidden ${
        isDone
          ? 'liquid-glass-pill-emerald'
          : isProcessing
          ? `${glassPillTone}`
          : `${accentBtn} text-white`
      } disabled:opacity-70 ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDone ? (
          <motion.span
            key="done"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            className="inline-flex items-center gap-1.5 pointer-events-none"
          >
            <AnimatedSelfDrawCheckmark size={18} />
            <span>Done · Ready</span>
          </motion.span>
        ) : isProcessing ? (
          <motion.span
            key="running"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-2 font-mono tabular-nums pointer-events-none"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4 -rotate-90 shrink-0" aria-hidden="true">
              <circle
                cx="10"
                cy="10"
                r={r}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="2.4"
              />
              <circle
                cx="10"
                cy="10"
                r={r}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 160ms ease-out' }}
              />
            </svg>
            <span>Processing {clamped}%</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-2 min-w-0 pointer-events-none"
          >
            <Icon className="w-3.5 h-3.5 icon-spring shrink-0" />
            <span className="truncate">{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

/**
 * Compact Liquid Glass Switch Toggle
 */
export const LiquidSwitchPill: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  id?: string;
  label?: string;
  accent?: 'blue' | 'indigo' | 'emerald';
  ariaLabel?: string;
}> = ({ checked, onChange, id, label, accent = 'blue', ariaLabel }) => {
  const fallbackId = useId();
  const resolvedId = id || fallbackId;
  const activeBg =
    accent === 'indigo'
      ? 'bg-indigo-600/90 border-indigo-400/50'
      : accent === 'emerald'
      ? 'bg-emerald-500/90 border-emerald-400/50'
      : 'bg-blue-600/90 border-blue-400/50';

  return (
    <div className="flex items-center justify-between gap-2.5 pt-0.5">
      {label && (
        <label
          htmlFor={resolvedId}
          className="text-xs text-slate-600 dark:text-slate-300 cursor-pointer select-none"
        >
          {label}
        </label>
      )}
      <button
        id={resolvedId}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel || label || 'Toggle option'}
        onClick={() => onChange(!checked)}
        className={`relative isolate w-10 h-5.5 rounded-full border p-0.5 transition-colors shrink-0 backdrop-blur-md ${
          checked
            ? `${activeBg} shadow-xs`
            : 'glass-well border-slate-300/80 dark:border-slate-700'
        }`}
      >
        <motion.span
          initial={false}
          animate={{ x: checked ? 18 : 0 }}
          transition={{ type: 'spring', stiffness: 520, damping: 32 }}
          className="block w-4 h-4 rounded-full bg-white shadow-sm ring-1 ring-slate-900/10 pointer-events-none"
        />
      </button>
    </div>
  );
};

/**
 * Fluid Spring-Sliding Liquid Glass Multi-Option Toggle Group (04 — Name Pill)
 */
export const LiquidOptionPillGroup: React.FC<{
  options: { label: string; value: string }[];
  value: string;
  onChange: (nextVal: string) => void;
  layoutId: string;
  accent?: 'blue' | 'indigo' | 'emerald';
  compact?: boolean;
}> = ({ options, value, onChange, layoutId, accent = 'blue', compact = false }) => {
  const glassClass =
    accent === 'indigo'
      ? 'liquid-glass-pill-indigo'
      : accent === 'emerald'
      ? 'liquid-glass-pill-emerald'
      : 'liquid-glass-pill-blue';

  return (
    <div className="flex flex-wrap gap-1 p-1 glass-well rounded-2xl relative">
      {options.map((opt) => {
        const isActive = opt.value === value;
        // Trim overly verbose parenthetical notes so compact pill labels stay crisp without wrapping
        const conciseLabel = opt.label.replace(/\s*\([^)]*\)/g, '').trim() || opt.label;
        return (
          <button
            key={opt.value}
            type="button"
            title={opt.label}
            aria-pressed={isActive}
            onClick={() => onChange(opt.value)}
            className={`relative isolate flex-1 min-w-fit px-2.5 ${
              compact ? 'py-1 text-[11px]' : 'py-1.5 text-[11px]'
            } font-semibold rounded-full transition-colors z-10 text-center whitespace-nowrap ${
              isActive
                ? 'font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className={`absolute inset-0 rounded-full -z-10 pointer-events-none ${glassClass}`}
              />
            )}
            <span className="relative z-10 block whitespace-nowrap pointer-events-none">{conciseLabel}</span>
          </button>
        );
      })}
    </div>
  );
};

export interface ProfileQuickToolChip {
  id: string;
  number: number;
  name: string;
  studio: 'pdf' | 'image' | 'extra';
}

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  themeMode?: ThemeMode;
  onChangeThemeMode?: (mode: ThemeMode) => void;
  completionAlertsEnabled: boolean;
  onToggleCompletionAlerts: () => void;
  isGuest: boolean;
  user: StudioAuthUser | null;
  pinnedCount: number;
  recentCount?: number;
  presetsCount?: number;
  outputsCount: number;
  totalToolsCount: number;
  platformMode?: StudioPlatformMode;
  canInstallPwa?: boolean;
  isIos?: boolean;
  onTriggerPwaInstall?: () => void;
  onDownloadApk?: () => void;
  apkChecking?: boolean;
  pinnedPreviewTools?: ProfileQuickToolChip[];
  recentPreviewTools?: ProfileQuickToolChip[];
  onJumpToTool?: (toolId: string) => void;
  onOpenShortcuts: () => void;
  onOpenSignIn: () => void;
  onClearWorkspace: () => void;
  onSignOut: () => void;
}

/**
 * Anchored Slide-Over Settings & Account Profile Drawer
 * Renders as a slide-up anchored bottom sheet on Mobile (< 768px) and right slide-over on Tablet/Desktop (>= 768px).
 * Shows identical full User Profile (photoURL, name, email, status, pinned, recents, presets) across Web, PWA, and Android APK.
 */
export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  themeMode,
  onChangeThemeMode,
  completionAlertsEnabled,
  onToggleCompletionAlerts,
  isGuest,
  user,
  pinnedCount,
  recentCount = 0,
  presetsCount = 0,
  outputsCount,
  totalToolsCount,
  platformMode = 'web',
  canInstallPwa = false,
  isIos = false,
  onTriggerPwaInstall,
  onDownloadApk,
  apkChecking = false,
  pinnedPreviewTools = [],
  recentPreviewTools = [],
  onJumpToTool,
  onOpenShortcuts,
  onOpenSignIn,
  onClearWorkspace,
  onSignOut,
}) => {
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const resolvedThemeMode: ThemeMode = themeMode ?? (isDark ? 'dark' : 'light');

  const providerLabel =
    user?.providerId === 'google.com'
      ? 'Google Account'
      : user?.providerId === 'password'
      ? 'Email Account'
      : 'Synced Session';

  const platformBadgeLabel =
    platformMode === 'apk'
      ? 'Android App · Offline Ready'
      : platformMode === 'twa'
      ? 'Android APK · True TWA'
      : platformMode === 'pwa'
      ? 'Installed PWA App'
      : 'Web Workstation';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 z-50 flex ${
            isMobileViewport ? 'items-end justify-center' : 'justify-end'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Workspace Settings Drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.preventDefault()}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-[2px] scroll-lock-backdrop"
            onClick={onClose}
          />
          <motion.aside
            initial={isMobileViewport ? { y: '100%' } : { x: '100%' }}
            animate={isMobileViewport ? { y: 0 } : { x: 0 }}
            exit={isMobileViewport ? { y: '100%' } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 36 }}
            onWheel={(e) => e.stopPropagation()}
            className={
              isMobileViewport
                ? 'relative z-10 w-full max-w-lg max-h-[86dvh] rounded-t-2xl glass-panel glass-specular border-t flex flex-col shadow-2xl overflow-hidden overscroll-contain'
                : 'relative z-10 w-full max-w-[360px] h-full max-h-[100dvh] glass-panel glass-specular border-l flex flex-col shadow-2xl overflow-hidden overscroll-contain'
            }
          >
            {isMobileViewport && (
              <div className="w-full pt-2 pb-0.5 flex justify-center shrink-0">
                <span className="w-9 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
              </div>
            )}
            {/* Header */}
            <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <AnimatedCircularIcon icon={Sliders} tone="blue" size="sm" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                    User Profile &amp; Settings
                  </h2>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {platformBadgeLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings drawer"
                className="p-1.5 rounded-xl glass-well text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors tactile-press group"
              >
                <X className="w-4 h-4 icon-spring" />
              </button>
            </div>

            {/* Body */}
            <div
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5 space-y-3"
            >
              {/* Identity Profile Hero Card */}
              <div className="p-3.5 glass-card glass-specular rounded-2xl space-y-3" data-testid="profile-hero-card">
                <div className="flex items-center gap-3">
                  <UserAvatarBadge user={user} isGuest={isGuest} size="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {isGuest
                          ? 'Guest Preview Mode'
                          : user?.displayName || 'Authenticated User'}
                      </div>
                      {!isGuest && user?.emailVerified && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-500 shrink-0"
                          aria-label="Verified account"
                        />
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                      {isGuest ? 'Preview-only session' : user?.email}
                    </div>
                    {!isGuest && (
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono text-blue-600 dark:text-blue-400">
                          {providerLabel}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                          {platformMode === 'twa' ? 'Chrome Session Synced' : 'UID Vault Active'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {isGuest ? (
                  <div className="space-y-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2">
                      <Eye className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        You can freely inspect all {totalToolsCount} tools and views. Sign in to run conversions, download files, share outputs, copy results, or sync favorites.
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenSignIn();
                      }}
                      className="w-full py-2.5 px-4 btn-accent-blue text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 tactile-press group"
                    >
                      <LogIn className="w-3.5 h-3.5 icon-spring" />
                      <span>Sign In / Create Account</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center justify-between text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Synced User Profile</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        Web · PWA · APK
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                      <div className="p-2 rounded-xl glass-well">
                        <div className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                          {pinnedCount}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          Pinned
                        </div>
                      </div>
                      <div className="p-2 rounded-xl glass-well">
                        <div className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                          {recentCount}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          Recents
                        </div>
                      </div>
                      <div className="p-2 rounded-xl glass-well">
                        <div className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                          {presetsCount}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          Presets
                        </div>
                      </div>
                      <div className="p-2 rounded-xl glass-well">
                        <div className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                          {outputsCount}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          Outputs
                        </div>
                      </div>
                    </div>

                    {(pinnedPreviewTools.length > 0 || recentPreviewTools.length > 0) && onJumpToTool && (
                      <div className="space-y-2 pt-1">
                        {pinnedPreviewTools.length > 0 && (
                          <div className="space-y-1">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                              <Star className="w-3 h-3 text-amber-500" />
                              <span>Pinned Tools</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {pinnedPreviewTools.slice(0, 4).map((pt) => (
                                <button
                                  key={pt.id}
                                  type="button"
                                  onClick={() => {
                                    onJumpToTool(pt.id);
                                    onClose();
                                  }}
                                  className="px-2 py-0.5 text-[10px] font-mono glass-well hover:border-blue-500 rounded-full text-slate-700 dark:text-slate-200 truncate max-w-[140px]"
                                >
                                  #{pt.number} {pt.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {recentPreviewTools.length > 0 && (
                          <div className="space-y-1">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-blue-500" />
                              <span>Recent Tools</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {recentPreviewTools.slice(0, 4).map((rt) => (
                                <button
                                  key={rt.id}
                                  type="button"
                                  onClick={() => {
                                    onJumpToTool(rt.id);
                                    onClose();
                                  }}
                                  className="px-2 py-0.5 text-[10px] font-mono glass-well hover:border-indigo-500 rounded-full text-slate-600 dark:text-slate-300 truncate max-w-[140px]"
                                >
                                  #{rt.number} {rt.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Install PWA & Android APK Multi-Platform Card */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold px-1">
                  Install App &amp; Android APK
                </div>
                <div className="p-3 glass-card rounded-2xl space-y-2">
                  <div className="flex items-start gap-2.5">
                    <AnimatedCircularIcon icon={Smartphone} tone="blue" size="sm" />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {platformMode === 'apk'
                          ? 'Running FileWorks Offline App (Android APK)'
                          : platformMode === 'twa'
                          ? 'Running FileWorks APK (TWA)'
                          : platformMode === 'pwa'
                          ? 'Installed Standalone PWA'
                          : 'Install Native-Feel App'}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {platformMode === 'apk'
                          ? 'Bundled on-device offline native Android container — zero browser required.'
                          : platformMode === 'twa'
                          ? 'Connected live to Chrome storage & profile sync. Updates deploy automatically.'
                          : platformMode === 'pwa'
                          ? 'Offline app-shell cached via Service Worker for instant on-device launches.'
                          : isIos
                          ? 'Tap Share in Safari, then choose "Add to Home Screen" for full-screen offline access.'
                          : 'Install to desktop or mobile home screen with offline shell & instant start.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    {platformMode === 'web' && onTriggerPwaInstall && (
                      <button
                        type="button"
                        onClick={onTriggerPwaInstall}
                        data-testid="settings-install-pwa-button"
                        className="flex-1 py-1.5 px-3 btn-accent-blue text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 tactile-press group"
                      >
                        <Download className="w-3.5 h-3.5 icon-spring" />
                        <span>
                          {canInstallPwa
                            ? 'Install PWA App'
                            : isIos
                            ? 'iOS Install Guide'
                            : 'Install / App Mode'}
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDownloadApk?.()}
                      disabled={apkChecking}
                      data-testid="settings-download-apk-button"
                      className="flex-1 py-1.5 px-3 glass-well hover:border-blue-500 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors tactile-press disabled:opacity-60"
                    >
                      <Smartphone className={`w-3.5 h-3.5 text-emerald-500 ${apkChecking ? 'animate-spin' : ''}`} />
                      <span>{apkChecking ? 'Checking APK...' : 'Download APK'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Appearance & Adaptive Studio Theme Mode */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                    Studio Theme
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    {resolvedThemeMode === 'system'
                      ? `System (${isDark ? 'Dark' : 'Light'})`
                      : resolvedThemeMode === 'dark'
                      ? 'Obsidian Dark'
                      : 'Daylight Pearl'}
                  </span>
                </div>
                <div className="p-2.5 glass-card rounded-2xl space-y-2">
                  <LiquidThemeBubbleSwitch
                    variant="inline"
                    showLabels
                    themeMode={resolvedThemeMode}
                    onChangeThemeMode={(nextMode) =>
                      onChangeThemeMode ? onChangeThemeMode(nextMode) : onToggleTheme()
                    }
                    testIdPrefix="settings-theme"
                    layoutId="settings-theme-mode-pill"
                  />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
                    Smoothly adapts contrast across Light, Dark, or OS appearance.
                  </p>
                </div>
              </div>

              {/* Notifications & Shortcuts */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold px-1">
                  Workflow &amp; Alerts
                </div>
                <div className="glass-card rounded-2xl divide-y divide-slate-200/70 dark:divide-slate-800 overflow-hidden">
                  <div className="p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full glass-well flex items-center justify-center shrink-0">
                        {completionAlertsEnabled ? (
                          <Bell className="w-4 h-4 text-emerald-500 icon-spring" />
                        ) : (
                          <BellOff className="w-4 h-4 text-slate-400 icon-spring" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          Completion Alerts
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          Notify when batch jobs finish
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={completionAlertsEnabled}
                      onClick={onToggleCompletionAlerts}
                      aria-label="Toggle Completion Alerts"
                      className={`relative isolate w-11 h-6 rounded-full border p-0.5 transition-colors backdrop-blur-md shrink-0 ${
                        completionAlertsEnabled
                          ? 'bg-emerald-500/90 border-emerald-400/50 shadow-xs'
                          : 'glass-well border-slate-300/80 dark:border-slate-700'
                      }`}
                    >
                      <motion.span
                        initial={false}
                        animate={{ x: completionAlertsEnabled ? 20 : 0 }}
                        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                        className="block w-4.5 h-4.5 rounded-full bg-white shadow-sm ring-1 ring-slate-900/10 pointer-events-none"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenShortcuts();
                    }}
                    className="w-full p-3 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-left group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full glass-well flex items-center justify-center shrink-0">
                        <Keyboard className="w-4 h-4 text-indigo-500 icon-spring" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          Keyboard Shortcuts
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Cmd+K, Alt+1..5 &amp; quick keys
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-lg glass-well text-slate-500">
                      ?
                    </span>
                  </button>
                </div>
              </div>

              {/* Architecture Overview Badge */}
              <div className="p-3 glass-well rounded-2xl flex items-center gap-2.5">
                <AnimatedCircularIcon icon={Sparkles} tone="indigo" size="sm" />
                <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {totalToolsCount} Local Studio Tools
                  </span>{' '}
                  — 100% browser WASM &amp; Web Worker processing.
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-3.5 py-2.5 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5 shrink-0 bg-slate-50/60 dark:bg-slate-950/45">
              {isGuest ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSignIn();
                  }}
                  className="w-full py-2 px-3 btn-accent-blue text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm group"
                >
                  <LogIn className="w-3.5 h-3.5 icon-spring" />
                  <span>Sign In to Unlock Full Features</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      onClearWorkspace();
                      onClose();
                    }}
                    className="w-full py-2 px-3 glass-well hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors group"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-slate-400 icon-spring" />
                    <span>Clear Workspace History</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSignOut();
                    }}
                    data-testid="header-sign-out-button"
                    className="w-full py-2 px-3 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm group"
                  >
                    <LogOut className="w-3.5 h-3.5 icon-spring" />
                    <span>Sign Out &amp; Lock Workspace</span>
                  </button>
                </>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/**
 * Signature Centered Logo Splash -> Flight-to-Top-Left + Circular Radial Reveal Overlay
 * Triggers cleanly both on initial website open and right after login/sign-up completes.
 */
export const LogoRadialRevealOverlay: React.FC<{
  stage: 'splash' | 'flying' | 'done';
  anchorX: number;
  anchorY: number;
  anchorScale?: number;
  onFinish?: () => void;
}> = ({ stage, anchorX, anchorY, anchorScale = 0.5714, onFinish }) => {
  if (stage === 'done') return null;

  const isFlying = stage === 'flying';
  const centerX = typeof window !== 'undefined' ? window.innerWidth / 2 : 720;
  const centerY = typeof window !== 'undefined' ? window.innerHeight / 2 : 450;
  const targetDx = anchorX - centerX;
  const targetDy = anchorY - centerY;
  const safeScale = Number.isFinite(anchorScale) && anchorScale > 0 ? anchorScale : 0.5714;

  return (
    <div
      aria-hidden="true"
      data-testid="logo-radial-reveal-overlay"
      className={`fixed inset-0 z-[120] overflow-hidden ${
        isFlying ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Expanding Luminous Ring Blooming Outward Synchronously From Target Anchor */}
      {isFlying && (
        <span
          style={{ left: `${anchorX}px`, top: `${anchorY}px` }}
          className="pointer-events-none fixed w-40 h-40 rounded-full border border-blue-400/45 dark:border-blue-300/35 radial-bloom-ring"
        />
      )}

      {/* Centered Logo Container: Strictly center-locked on the 56px emblem box so flight lands pixel-exact */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ x: 0, y: 0, scale: 1.18, opacity: 0 }}
          animate={
            isFlying
              ? {
                  x: targetDx,
                  y: targetDy,
                  scale: safeScale,
                  opacity: [1, 1, 0],
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1.12,
                  opacity: 1,
                }
          }
          transition={
            isFlying
              ? {
                  duration: 0.82,
                  ease: [0.22, 1, 0.36, 1],
                  opacity: { times: [0, 0.86, 1], duration: 0.82 },
                }
              : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
          }
          onAnimationComplete={() => {
            if (isFlying) {
              onFinish?.();
            }
          }}
          className="radial-reveal-logo-flight relative flex items-center justify-center"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(99,102,241,0.12) 48%, transparent 72%)',
            }}
          />
          <FileWorksLogo size="xl" animateEntrance={!isFlying} isLoading={!isFlying} />
          <motion.span
            animate={{ opacity: isFlying ? 0 : 1, y: isFlying ? -4 : 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="pointer-events-none absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 text-xs font-extrabold tracking-tight font-display text-slate-900 dark:text-white whitespace-nowrap"
          >
            FileWorks
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
};
