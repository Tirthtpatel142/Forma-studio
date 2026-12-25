import React, { useState, useEffect, useId } from 'react';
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
 * Clean Architectural Logo Emblem (Zero spinning ring clutter)
 */
export const AnimatedOrbitalLogo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'sm' }) => {
  const dims =
    size === 'lg'
      ? { box: 'w-12 h-12 rounded-2xl', img: 'w-8 h-8' }
      : size === 'md'
      ? { box: 'w-10 h-10 rounded-xl', img: 'w-6.5 h-6.5' }
      : { box: 'w-8 h-8 rounded-xl', img: 'w-5.5 h-5.5' };

  return (
    <span
      className={`relative ${dims.box} bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-700/80 shadow-xs flex items-center justify-center shrink-0 circular-hover-pop overflow-hidden`}
    >
      <img
        src="./assets/forma-logo.png"
        alt="Forma Studio Logo"
        referrerPolicy="no-referrer"
        className={`relative ${dims.img} object-contain transition-transform duration-300 group-hover:scale-105 select-none`}
      />
    </span>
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
      layout
      type="button"
      onClick={onClick}
      disabled={disabled || isProcessing}
      data-testid={testId}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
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
          layout
          transition={{ type: 'spring', stiffness: 520, damping: 32 }}
          className={`block w-4 h-4 rounded-full bg-white shadow-sm ring-1 ring-slate-900/10 pointer-events-none ${
            checked ? 'ml-4.5' : 'ml-0'
          }`}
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
    platformMode === 'twa'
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.aside
            initial={isMobileViewport ? { y: '100%' } : { x: '100%' }}
            animate={isMobileViewport ? { y: 0 } : { x: 0 }}
            exit={isMobileViewport ? { y: '100%' } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 36 }}
            className={
              isMobileViewport
                ? 'relative z-10 w-full max-w-lg max-h-[84dvh] rounded-t-2xl glass-panel glass-specular border-t flex flex-col shadow-2xl overflow-hidden'
                : 'relative z-10 w-full max-w-[360px] h-full glass-panel glass-specular border-l flex flex-col shadow-2xl overflow-hidden'
            }
          >
            {isMobileViewport && (
              <div className="w-full pt-2 pb-0.5 flex justify-center shrink-0">
                <span className="w-9 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />
              </div>
            )}
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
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
            <div className="flex-1 overflow-y-auto p-4 pb-6 space-y-4">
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
                        {platformMode === 'twa'
                          ? 'Running Forma Studio APK (True TWA)'
                          : platformMode === 'pwa'
                          ? 'Installed Standalone PWA'
                          : 'Install Native-Feel App'}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {platformMode === 'twa'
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
                <div className="p-2 glass-card rounded-2xl space-y-1.5">
                  <div
                    role="group"
                    aria-label="Studio theme mode"
                    className="relative grid grid-cols-3 gap-1 p-1 rounded-xl glass-well"
                  >
                    {(['light', 'dark', 'system'] as const).map((modeOption) => {
                      const active = resolvedThemeMode === modeOption;
                      const IconComp =
                        modeOption === 'light' ? Sun : modeOption === 'dark' ? Moon : Monitor;
                      const label =
                        modeOption === 'light' ? 'Light' : modeOption === 'dark' ? 'Dark' : 'System';
                      return (
                        <button
                          key={modeOption}
                          type="button"
                          onClick={() =>
                            onChangeThemeMode ? onChangeThemeMode(modeOption) : onToggleTheme()
                          }
                          aria-pressed={active}
                          data-testid={`settings-theme-${modeOption}`}
                          className={`relative isolate py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors z-10 ${
                            active
                              ? 'font-bold'
                              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="settings-theme-mode-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                              className="absolute inset-0 rounded-lg liquid-glass-pill-blue -z-10 pointer-events-none"
                            />
                          )}
                          <IconComp className="w-3.5 h-3.5 icon-spring shrink-0" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1.5">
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
                        layout
                        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                        className={`block w-4.5 h-4.5 rounded-full bg-white shadow-sm ring-1 ring-slate-900/10 pointer-events-none ${
                          completionAlertsEnabled ? 'ml-5' : 'ml-0'
                        }`}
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
            {!isGuest && (
              <div className="px-4 py-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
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
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
