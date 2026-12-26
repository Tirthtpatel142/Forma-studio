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
  BookOpen,
  ChevronDown,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import type { StudioAuthUser } from '../contexts/AuthContext';
import type { StudioPlatformMode, ThemeMode } from '../utils/platformRuntime';
import { triggerNativeHaptic } from '../utils/nativeAndroidBridge';

/**
 * Flagship FileWorks App Icon Component
 * Uses the attached stacked-sheet FileWorks emblem asset at crisp vector-scaled proportions
 * with GPU-only transform/opacity spring entrance, hover lift, tap press, and loading pulse.
 */
export const FileWorksLogo: React.FC<{
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  animateEntrance?: boolean;
  isLoading?: boolean;
  className?: string;
}> = ({ size = 'sm', animateEntrance = false, isLoading = false, className = '' }) => {
  const dims =
    size === 'xl'
      ? 'w-14 h-14 rounded-[16px]'
      : size === 'lg'
      ? 'w-12 h-12 rounded-[14px]'
      : size === 'md'
      ? 'w-10 h-10 rounded-[12px]'
      : size === 'xs'
      ? 'w-6 h-6 rounded-[7px]'
      : 'w-8 h-8 rounded-[10px]';

  return (
    <motion.span
      initial={animateEntrance ? { opacity: 0, scale: 0.82 } : false}
      animate={
        isLoading
          ? { opacity: 1, scale: [1, 1.06, 1] }
          : { opacity: 1, scale: 1 }
      }
      transition={
        isLoading
          ? { repeat: Infinity, duration: 1.4, ease: 'easeInOut' }
          : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
      }
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      className={`relative isolate ${dims} inline-flex items-center justify-center shrink-0 overflow-hidden shadow-sm ring-1 ring-slate-900/15 dark:ring-white/15 bg-[#070B18] select-none ${className}`}
    >
      <img
        src="./assets/fileworks-logo.png"
        alt="FileWorks"
        draggable={false}
        decoding="async"
        className="w-full h-full object-cover pointer-events-none select-none"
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
      style={
        variant === 'fixed'
          ? {
              top: 'calc(0.75rem + var(--safe-top))',
              right: 'max(0.85rem, var(--safe-right))',
            }
          : undefined
      }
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
            onClick={() => {
              triggerNativeHaptic('tick');
              onChangeThemeMode(m.id);
            }}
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
  const tooltipRef = useRef<HTMLDivElement | null>(null);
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
  const hoveredIdRef = useRef<T | null>(null);
  const tooltipLeftRef = useRef<number>(0);

  const [scrubHoveredId, setScrubHoveredId] = useState<T | null>(null);

  const resetDomWaveTransforms = () => {
    tabs.forEach((tab) => {
      const btn = itemRefs.current[tab.id];
      if (btn) {
        btn.style.transform = '';
      }
    });
  };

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
    hoveredIdRef.current = null;
    resetDomWaveTransforms();
    setScrubHoveredId(null);
  };

  useEffect(() => {
    return () => {
      if (rafPendingRef.current !== null) window.cancelAnimationFrame(rafPendingRef.current);
      if (idleHideTimerRef.current !== null) window.clearTimeout(idleHideTimerRef.current);
    };
  }, []);

  const findHoveredTabAtClientX = (clientX: number) => {
    const dockEl = dockRef.current;
    if (!dockEl) return null;
    const dockRect = dockEl.getBoundingClientRect();
    const relX = clientX - dockRect.left;

    let closestId: T = activeId;
    let minDist = Infinity;
    let closestCenterX = relX;

    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      const btn = itemRefs.current[tab.id];
      if (!btn) continue;
      const center = btn.offsetLeft + btn.offsetWidth / 2;
      const d = Math.abs(relX - center);
      if (d < minDist) {
        minDist = d;
        closestId = tab.id;
        closestCenterX = center;
      }
    }

    const edgePad = mode === 'mobile' ? 66 : 64;
    const clampedTooltipX = Math.max(edgePad, Math.min(dockRect.width - edgePad, closestCenterX));
    return { relX, closestId, clampedTooltipX };
  };

  const applyWaveToDomFromClientX = (clientX: number) => {
    const res = findHoveredTabAtClientX(clientX);
    if (!res) return;
    const radius = mode === 'mobile' ? 112 : 124;
    const maxLift = mode === 'mobile' ? -6 : -2.5;
    const maxScaleDelta = mode === 'mobile' ? 0.28 : 0.14;

    for (let i = 0; i < tabs.length; i++) {
      const btn = itemRefs.current[tabs[i].id];
      if (!btn) continue;
      const center = btn.offsetLeft + btn.offsetWidth / 2;
      const dist = Math.abs(res.relX - center);
      if (dist >= radius) {
        if (btn.style.transform) btn.style.transform = '';
      } else {
        const w = Math.pow(Math.cos((dist / radius) * (Math.PI / 2)), 2);
        const scale = 1 + maxScaleDelta * w;
        const liftY = maxLift * w;
        btn.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
    }

    tooltipLeftRef.current = res.clampedTooltipX;
    if (tooltipRef.current) {
      tooltipRef.current.style.transform = `translate3d(${res.clampedTooltipX.toFixed(1)}px, 0, 0) translateX(-50%)`;
    }
    if (hoveredIdRef.current !== res.closestId) {
      hoveredIdRef.current = res.closestId;
      triggerNativeHaptic('tick');
      setScrubHoveredId(res.closestId);
    }
  };

  const scheduleWaveUpdate = (clientX: number) => {
    pendingClientXRef.current = clientX;
    if (rafPendingRef.current !== null) return;
    rafPendingRef.current = window.requestAnimationFrame(() => {
      rafPendingRef.current = null;
      const cx = pendingClientXRef.current;
      if (cx === null || (!scrubActiveRef.current && !isScrubbingRef.current)) return;
      applyWaveToDomFromClientX(cx);
    });
  };

  const hoveredTab = scrubHoveredId ? tabs.find((t) => t.id === scrubHoveredId) || null : null;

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

        const candidate = findHoveredTabAtClientX(x);
        if (candidate) {
          crossedIdsRef.current.add(String(candidate.closestId));
        }

        const isMouseDragging =
          (e.buttons & 1) === 1 && Math.abs(x - (desktopOriginXRef.current ?? x)) >= 20;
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
        hoveredIdRef.current = null;
        setScrubHoveredId(null);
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
        if (isScrubbingRef.current && hoveredIdRef.current) {
          triggerNativeHaptic('tap');
          onSelect(hoveredIdRef.current);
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
      {hoveredTab && (
        <div
          ref={(el) => {
            tooltipRef.current = el;
            if (el) {
              el.style.transform = `translate3d(${tooltipLeftRef.current.toFixed(1)}px, 0, 0) translateX(-50%)`;
            }
          }}
          data-testid={`dock-scrub-tooltip-${mode}`}
          className={`pointer-events-none absolute left-0 ${
            mode === 'mobile' ? 'bottom-[calc(100%+10px)]' : 'top-[calc(100%+9px)]'
          } z-50 will-change-transform`}
        >
          <div
            className={`px-3 py-1 rounded-full ${hoveredTab.pillClass} text-[11px] font-bold whitespace-nowrap shadow-lg`}
          >
            {hoveredTab.fullLabel || hoveredTab.label}
          </div>
        </div>
      )}

      {tabs.map((tab) => {
        const IconComp = tab.icon;
        const isActive = activeId === tab.id;

        if (mode === 'mobile') {
          return (
            <button
              key={tab.id}
              ref={(el) => {
                itemRefs.current[tab.id] = el;
              }}
              type="button"
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                triggerNativeHaptic('tap');
                onSelect(tab.id);
              }}
              className={`gpu-dock-item relative isolate h-10 rounded-full flex items-center justify-center text-xs transition-[transform,color] duration-150 ease-out z-10 group shrink-0 origin-bottom ${
                isActive
                  ? `flex-[2.2] px-3 gap-1.5 ${tab.activeTextClass}`
                  : 'flex-1 px-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 460, damping: 32, mass: 0.78 }}
                  className={`absolute inset-0 rounded-full -z-10 pointer-events-none ${tab.pillClass}`}
                />
              )}
              <IconComp className="w-4 h-4 icon-spring shrink-0 pointer-events-none" />
              {isActive && (
                <motion.span
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="truncate leading-none whitespace-nowrap pointer-events-none"
                >
                  {tab.label}
                </motion.span>
              )}
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            ref={(el) => {
              itemRefs.current[tab.id] = el;
            }}
            type="button"
            onClick={() => {
              triggerNativeHaptic('tap');
              onSelect(tab.id);
            }}
            className={`gpu-dock-item relative isolate px-2.5 xl:px-3 py-1.5 rounded-full transition-[transform,color] duration-150 ease-out flex items-center gap-1 lg:gap-1.5 whitespace-nowrap shrink-0 z-10 group ${
              isActive
                ? tab.activeTextClass
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 440, damping: 32, mass: 0.82 }}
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
          </button>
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
  onCancel?: () => void;
  isNativeApk?: boolean;
}> = ({
  progress,
  label = 'Processing on-device in Web Worker engine...',
  accent = 'blue',
  onCancel,
  isNativeApk = false,
}) => {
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
              {isNativeApk
                ? 'On-Device Worker Thread · Offline'
                : 'Local Worker Thread · Zero Cloud Upload'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-mono text-xs font-bold tabular-nums px-2.5 py-1 rounded-full glass-well text-blue-600 dark:text-blue-300">
            {clamped}%
          </span>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              data-testid="cancel-processing-button"
              className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-rose-500/12 text-rose-600 dark:text-rose-400 border border-rose-500/25 hover:bg-rose-500/20 transition-colors tactile-press"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
      <div className="w-full h-2 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="w-full h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 transition-transform duration-150 ease-out origin-left rounded-full will-change-transform"
          style={{ transform: `scaleX(${clamped / 100}) translateZ(0)` }}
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
        onClick={() => {
          triggerNativeHaptic('tick');
          onChange(!checked);
        }}
        className={`relative isolate w-10 h-5.5 rounded-full border p-0.5 transition-colors shrink-0 ${
          checked
            ? `${activeBg} shadow-xs`
            : 'glass-well border-slate-300/80 dark:border-slate-700'
        }`}
      >
        <motion.span
          initial={false}
          animate={{ x: checked ? 18 : 0 }}
          transition={{ type: 'spring', stiffness: 520, damping: 32 }}
          className="block w-4 h-4 pointer-events-none"
        >
          <span className="elastic-switch-thumb block w-full h-full rounded-full bg-white shadow-sm ring-1 ring-slate-900/10" />
        </motion.span>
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

function formatCompactCacheSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export interface WorkspaceCleanerHeroCardProps {
  tempBlobsCount: number;
  estimatedCacheBytes: number;
  recentCount: number;
  presetsCount: number;
  isDark?: boolean;
  compact?: boolean;
  testId?: string;
  onCleanWorkspace: () => void;
}

/**
 * Interactive Workspace Clean Hero Card with Glowing Animated Translucent Orb & Sweep Animation.
 * Uses pure CSS radial gradients and GPU-composited transform/opacity ripples only (zero blur lag).
 */
export const WorkspaceCleanerHeroCard: React.FC<WorkspaceCleanerHeroCardProps> = ({
  tempBlobsCount,
  estimatedCacheBytes,
  recentCount,
  presetsCount,
  isDark = false,
  compact = false,
  testId = 'clean-workspace-orb-button',
  onCleanWorkspace,
}) => {
  const [cleanPhase, setCleanPhase] = useState<'idle' | 'cleaning' | 'cleaned'>('idle');
  const timerIdsRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timerIdsRef.current.forEach((id) => window.clearTimeout(id));
      timerIdsRef.current = [];
    };
  }, []);

  const handleCleanClick = () => {
    if (cleanPhase === 'cleaning') return;
    timerIdsRef.current.forEach((id) => window.clearTimeout(id));
    timerIdsRef.current = [];
    triggerNativeHaptic('tap');
    setCleanPhase('cleaning');

    const tFinishSweep = window.setTimeout(() => {
      onCleanWorkspace();
      triggerNativeHaptic('success');
      setCleanPhase('cleaned');
    }, 560);

    const tReset = window.setTimeout(() => {
      setCleanPhase('idle');
    }, 2800);

    timerIdsRef.current = [tFinishSweep, tReset];
  };

  const isCleaning = cleanPhase === 'cleaning';
  const isCleaned = cleanPhase === 'cleaned';

  const orbCoreGradient = isCleaned
    ? isDark
      ? 'radial-gradient(circle at 32% 28%, rgba(110,231,183,0.92) 0%, rgba(16,185,129,0.72) 45%, rgba(5,150,105,0.45) 100%)'
      : 'radial-gradient(circle at 32% 28%, rgba(236,253,245,0.96) 0%, rgba(110,231,183,0.85) 48%, rgba(16,185,129,0.68) 100%)'
    : isDark
    ? 'radial-gradient(circle at 32% 28%, rgba(191,219,254,0.92) 0%, rgba(59,130,246,0.72) 48%, rgba(79,70,229,0.48) 100%)'
    : 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.98) 0%, rgba(191,219,254,0.88) 46%, rgba(96,165,250,0.72) 100%)';

  return (
    <div
      data-testid="workspace-cleaner-hero-card"
      className={`glass-card bento-card-wash ${
        isCleaned ? 'bento-wash-emerald border-emerald-500/40' : 'bento-wash-blue'
      } rounded-2xl relative overflow-hidden transition-colors duration-300 ${
        compact ? 'p-3 space-y-2.5' : 'p-4 space-y-3'
      }`}
    >
      {/* GPU Circular Sweep Ripples During Cleaning */}
      {isCleaning && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span
            className="clean-sweep-ripple absolute left-6 top-6 w-16 h-16 rounded-full border-2 border-blue-400/55 dark:border-blue-300/45"
          />
          <span
            style={{ animationDelay: '130ms' }}
            className="clean-sweep-ripple absolute left-6 top-6 w-16 h-16 rounded-full border border-emerald-400/55 dark:border-emerald-300/45"
          />
        </div>
      )}

      <div className="flex items-center gap-3">
        {/* Soft Glowing Translucent Animated Orb */}
        <div
          className={`relative shrink-0 flex items-center justify-center ${
            compact ? 'w-12 h-12' : 'w-14 h-14'
          }`}
        >
          {/* Ambient Halo */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-full transition-transform duration-500"
            style={{
              background: isCleaned
                ? 'radial-gradient(circle, rgba(16,185,129,0.28) 0%, transparent 72%)'
                : 'radial-gradient(circle, rgba(59,130,246,0.26) 0%, transparent 72%)',
              transform: isCleaning ? 'scale(1.22)' : 'scale(1)',
            }}
          />
          {/* Rotating Orbital Specular Rim */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full border border-dashed clean-orb-ring-spin ${
              isCleaned
                ? 'border-emerald-500/45 dark:border-emerald-400/45'
                : 'border-blue-500/40 dark:border-blue-400/40'
            }`}
          />
          {/* Orb Core */}
          <motion.div
            animate={
              isCleaning
                ? { scale: [1, 1.14, 0.96, 1.06] }
                : isCleaned
                ? { scale: 1.03 }
                : { scale: 1 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: orbCoreGradient }}
            className={`relative z-10 rounded-full border border-white/65 dark:border-white/25 shadow-lg flex items-center justify-center clean-orb-breathe ${
              compact ? 'w-10 h-10' : 'w-12 h-12'
            }`}
          >
            {isCleaned ? (
              <AnimatedSelfDrawCheckmark
                size={compact ? 17 : 20}
                className="text-emerald-700 dark:text-white"
              />
            ) : (
              <Sparkles
                className={`${
                  compact ? 'w-4 h-4' : 'w-4.5 h-4.5'
                } text-blue-700 dark:text-white ${isCleaning ? 'animate-spin' : ''}`}
              />
            )}
          </motion.div>
        </div>

        {/* Real Telemetry Readout */}
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                isCleaned
                  ? 'bg-emerald-500/12 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                  : isCleaning
                  ? 'bg-blue-500/15 border-blue-500/30 text-blue-700 dark:text-blue-300'
                  : 'bg-slate-200/70 dark:bg-slate-800/80 border-slate-300/60 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {isCleaned
                ? 'Workspace Clean'
                : isCleaning
                ? 'Sweeping Cache...'
                : 'Workspace Cache'}
            </span>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
              {tempBlobsCount} temp {tempBlobsCount === 1 ? 'blob' : 'blobs'}
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-extrabold font-mono text-slate-900 dark:text-white">
              {isCleaned ? '0 KB' : formatCompactCacheSize(estimatedCacheBytes)}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {isCleaned ? 'temporary cache cleared' : 'in local session memory'}
            </span>
          </div>

          <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span>{recentCount} history items</span>
            <span>&bull;</span>
            <span>{presetsCount} presets kept</span>
          </div>
        </div>
      </div>

      {/* Action CTA Row */}
      <button
        type="button"
        onClick={handleCleanClick}
        disabled={isCleaning}
        data-testid={testId}
        className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all tactile-press group cursor-pointer ${
          isCleaned
            ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
            : 'btn-accent-blue text-white shadow-sm disabled:opacity-75'
        }`}
      >
        {isCleaned ? (
          <>
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Workspace Clean</span>
          </>
        ) : (
          <>
            <Trash2 className="w-3.5 h-3.5 icon-spring" />
            <span>{isCleaning ? 'Cleaning Workspace...' : 'Clean Workspace'}</span>
            {!isCleaning && <ArrowUpRight className="w-3.5 h-3.5 icon-arrow-diag" />}
          </>
        )}
      </button>
    </div>
  );
};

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
  tempBlobsCount?: number;
  estimatedCacheBytes?: number;
  historyCount?: number;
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
  tempBlobsCount = 0,
  estimatedCacheBytes = 0,
  historyCount = 0,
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

  const [openInfoSection, setOpenInfoSection] = useState<'guide' | 'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!isOpen) setOpenInfoSection(null);
  }, [isOpen]);

  const resolvedThemeMode: ThemeMode = themeMode ?? (isDark ? 'dark' : 'light');

  const providerLabel =
    user?.providerId === 'google.com'
      ? 'Google Account'
      : user?.providerId === 'password'
      ? 'Email Account'
      : 'Synced Session';

  const platformBadgeLabel =
    platformMode === 'apk'
      ? 'On-Device · Offline · Standalone APK'
      : platformMode === 'twa'
      ? 'Android App · TWA'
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
            transition={{ duration: 0.16 }}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.preventDefault()}
            className="fixed inset-0 bg-slate-950/60 scroll-lock-backdrop"
            onClick={onClose}
          />
          <motion.aside
            initial={isMobileViewport ? { y: '100%' } : { x: '100%' }}
            animate={isMobileViewport ? { y: 0 } : { x: 0 }}
            exit={isMobileViewport ? { y: '100%' } : { x: '100%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onWheel={(e) => e.stopPropagation()}
            style={isMobileViewport ? undefined : { paddingTop: 'var(--safe-top)' }}
            className={
              isMobileViewport
                ? 'relative z-10 w-full max-w-lg max-h-[90dvh] rounded-t-2xl glass-panel glass-specular border-t flex flex-col shadow-2xl overflow-hidden overscroll-contain'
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
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain -webkit-overflow-scrolling-touch p-3 space-y-2.5"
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

              {/* Workspace Health & Interactive Orb Cleaner */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold px-1">
                  Workspace Health
                </div>
                <WorkspaceCleanerHeroCard
                  compact
                  tempBlobsCount={tempBlobsCount}
                  estimatedCacheBytes={estimatedCacheBytes}
                  recentCount={historyCount || recentCount + outputsCount}
                  presetsCount={presetsCount}
                  isDark={isDark}
                  testId="clean-workspace-orb-button"
                  onCleanWorkspace={onClearWorkspace}
                />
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
                      className={`relative isolate w-11 h-6 rounded-full border p-0.5 transition-colors shrink-0 ${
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
              <div className="p-2.5 glass-well rounded-2xl flex items-center gap-2.5">
                <AnimatedCircularIcon icon={Sparkles} tone="indigo" size="sm" />
                <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {totalToolsCount} Local Studio Tools
                  </span>{' '}
                  — 100% on-device WASM &amp; Web Worker processing.
                </div>
              </div>

              {/* Collapsible Guide & Legal Section (All headings collapsed cleanly by default) */}
              <div className="space-y-1.5" data-testid="settings-help-legal-section">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold px-1">
                  About, Help &amp; Legal
                </div>
                <div className="glass-card rounded-2xl divide-y divide-slate-200/70 dark:divide-slate-800 overflow-hidden">
                  {/* 1. How to Use FileWorks */}
                  <div>
                    <button
                      type="button"
                      aria-expanded={openInfoSection === 'guide'}
                      onClick={() =>
                        setOpenInfoSection((cur) => (cur === 'guide' ? null : 'guide'))
                      }
                      data-testid="settings-heading-guide"
                      className="w-full p-2.5 flex items-center justify-between gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-left"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-full glass-well flex items-center justify-center shrink-0">
                          <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          How to Use FileWorks
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          openInfoSection === 'guide' ? 'rotate-180 text-blue-500' : ''
                        }`}
                      />
                    </button>
                    {openInfoSection === 'guide' && (
                      <div className="px-3 pb-3 pt-1 text-[11px] text-slate-600 dark:text-slate-300 space-y-1.5 leading-relaxed border-t border-slate-100 dark:border-slate-800/70">
                        <p>
                          <strong className="text-slate-900 dark:text-white">PDF &amp; Image Studios:</strong> Pick any tool from the sidebar or Catalog, drop or select local files, adjust options, and execute right on your device.
                        </p>
                        <p>
                          <strong className="text-slate-900 dark:text-white">Offline Local Privacy:</strong> Document merges, conversions, image filters, QR/steganography, and calculators process locally inside your device memory—zero files are sent to any server.
                        </p>
                        <p>
                          <strong className="text-slate-900 dark:text-white">Guest Preview vs. Logged-In Downloads:</strong> Guest Mode unlocks full visual previews of every screen and workbench. Sign in with Google or Email anytime to download, save, export, copy outputs, or sync favorites.
                        </p>
                        <p>
                          <strong className="text-slate-900 dark:text-white">Gestures:</strong> Swipe left/right cleanly between studio sections (PDF ↔ Image ↔ Calc ↔ Flows ↔ Logs), tap bottom bar tabs to glide cleanly, or slide your finger across the bottom dock to scrub-preview sections.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* 2. Privacy Policy */}
                  <div>
                    <button
                      type="button"
                      aria-expanded={openInfoSection === 'privacy'}
                      onClick={() =>
                        setOpenInfoSection((cur) => (cur === 'privacy' ? null : 'privacy'))
                      }
                      data-testid="settings-heading-privacy"
                      className="w-full p-2.5 flex items-center justify-between gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-left"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-full glass-well flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          Privacy Policy
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          openInfoSection === 'privacy' ? 'rotate-180 text-emerald-500' : ''
                        }`}
                      />
                    </button>
                    {openInfoSection === 'privacy' && (
                      <div className="px-3 pb-3 pt-1 text-[11px] text-slate-600 dark:text-slate-300 space-y-1.5 leading-relaxed border-t border-slate-100 dark:border-slate-800/70">
                        <p>
                          <strong className="text-slate-900 dark:text-white">Zero File Uploads:</strong> All core PDF, Image, Data/Art, and Calculator tools run locally in your browser or offline Capacitor container. Your source documents and processed images stay strictly on your device.
                        </p>
                        <p>
                          <strong className="text-slate-900 dark:text-white">Firebase Auth &amp; Profile Storage:</strong> When signed in, your UID, name, email, and avatar are managed via Firebase Authentication solely to isolate and sync your theme preference, pinned tools, recent history, and custom presets. Guest sessions store no personal profile and wipe cleanly on exit.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* 3. Terms & Conditions */}
                  <div>
                    <button
                      type="button"
                      aria-expanded={openInfoSection === 'terms'}
                      onClick={() =>
                        setOpenInfoSection((cur) => (cur === 'terms' ? null : 'terms'))
                      }
                      data-testid="settings-heading-terms"
                      className="w-full p-2.5 flex items-center justify-between gap-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-left"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-full glass-well flex items-center justify-center shrink-0">
                          <FileText className="w-3.5 h-3.5 text-indigo-500" />
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          Terms &amp; Conditions
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          openInfoSection === 'terms' ? 'rotate-180 text-indigo-500' : ''
                        }`}
                      />
                    </button>
                    {openInfoSection === 'terms' && (
                      <div className="px-3 pb-3 pt-1 text-[11px] text-slate-600 dark:text-slate-300 space-y-1.5 leading-relaxed border-t border-slate-100 dark:border-slate-800/70">
                        <p>
                          <strong className="text-slate-900 dark:text-white">License &amp; Acceptable Use:</strong> FileWorks is provided on an &ldquo;as is&rdquo; basis for lawful document, image, and utility workflows across Web, PWA, and standalone Android APK builds.
                        </p>
                        <p>
                          <strong className="text-slate-900 dark:text-white">User Responsibility:</strong> You retain full ownership and responsibility for any files processed with FileWorks and should keep backups of critical original documents before running destructive batch edits.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div
              style={{ paddingBottom: 'calc(0.65rem + var(--safe-bottom))' }}
              className="px-3.5 pt-2.5 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5 shrink-0 bg-slate-50/60 dark:bg-slate-950/45"
            >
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
  const flightRef = useRef<HTMLDivElement>(null);
  const finishCalledRef = useRef(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const isFlying = stage === 'flying';
  const centerX = typeof window !== 'undefined' ? window.innerWidth / 2 : 720;
  const centerY = typeof window !== 'undefined' ? window.innerHeight / 2 : 450;
  const targetDx = anchorX - centerX;
  const targetDy = anchorY - centerY;
  const safeScale = Number.isFinite(anchorScale) && anchorScale > 0 ? anchorScale : 0.5714;

  React.useLayoutEffect(() => {
    const el = flightRef.current;
    if (!el || stage === 'done') return;

    if (stage === 'splash') {
      finishCalledRef.current = false;
      const splashAnim = el.animate(
        [
          { transform: 'translate3d(0px, 0px, 0) scale(1.14)', opacity: 0 },
          { transform: 'translate3d(0px, 0px, 0) scale(1.06)', opacity: 1 },
        ],
        { duration: 180, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
      return () => splashAnim.cancel();
    }

    finishCalledRef.current = false;
    const handleDone = () => {
      if (finishCalledRef.current) return;
      finishCalledRef.current = true;
      onFinishRef.current?.();
    };

    const anim = el.animate(
      [
        { transform: 'translate3d(0px, 0px, 0) scale(1.06)', opacity: 1 },
        {
          transform: `translate3d(${(targetDx * 0.96).toFixed(1)}px, ${(targetDy * 0.96).toFixed(1)}px, 0) scale(${(safeScale * 1.015).toFixed(4)})`,
          opacity: 1,
          offset: 0.85,
        },
        {
          transform: `translate3d(${targetDx.toFixed(1)}px, ${targetDy.toFixed(1)}px, 0) scale(${safeScale.toFixed(4)})`,
          opacity: 0,
        },
      ],
      {
        duration: 660,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      }
    );

    anim.onfinish = handleDone;
    const safetyTimer = window.setTimeout(handleDone, 740);
    return () => {
      window.clearTimeout(safetyTimer);
      anim.cancel();
    };
  }, [stage, targetDx, targetDy, safeScale]);

  if (stage === 'done') return null;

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

      {/* Centered Logo Container: Pure GPU Compositor WAAPI Flight to Top-Left Anchor */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <div
          ref={flightRef}
          style={{
            transform: 'translate3d(0px, 0px, 0) scale(1.06)',
            willChange: 'transform, opacity',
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
          <FileWorksLogo size="xl" animateEntrance={false} isLoading={!isFlying} />
          <span
            style={{
              opacity: isFlying ? 0 : 1,
              transform: isFlying ? 'translate3d(-50%, -4px, 0)' : 'translate3d(-50%, 0px, 0)',
              transition: 'opacity 140ms ease-out, transform 140ms ease-out',
            }}
            className="pointer-events-none absolute top-[calc(100%+10px)] left-1/2 text-xs font-extrabold tracking-tight font-display text-slate-900 dark:text-white whitespace-nowrap"
          >
            FileWorks
          </span>
        </div>
      </div>
    </div>
  );
};
