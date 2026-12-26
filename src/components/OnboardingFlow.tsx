import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { FileWorksLogo, AnimatedSelfDrawCheckmark } from './AnimatedMotion';
import { triggerNativeHaptic } from '../utils/nativeAndroidBridge';

interface OnboardingFlowProps {
  onComplete: () => void;
}

interface OnboardingChapter {
  id: 'all-in-one' | 'private-offline' | 'preview-export';
  badge: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  accentGradientClass: string;
  badgeClass: string;
  washClass: string;
}

const CHAPTERS: OnboardingChapter[] = [
  {
    id: 'all-in-one',
    badge: '01 · ALL-IN-ONE STUDIO',
    headlineLine1: 'Every file tool.',
    headlineLine2: 'Zero friction.',
    subtitle:
      '169+ PDF, image, converter, and data tools unified inside one fast, fluid workspace.',
    accentGradientClass:
      'text-blue-600 dark:text-blue-400',
    badgeClass:
      'bg-blue-500/10 border-blue-500/25 text-blue-700 dark:text-blue-300',
    washClass: 'bento-wash-blue',
  },
  {
    id: 'private-offline',
    badge: '02 · PRIVATE & OFFLINE',
    headlineLine1: '100% on-device.',
    headlineLine2: 'Works offline.',
    subtitle:
      'Files stay private on your device with full offline processing inside your browser and APK.',
    accentGradientClass:
      'text-emerald-600 dark:text-emerald-400',
    badgeClass:
      'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300',
    washClass: 'bento-wash-emerald',
  },
  {
    id: 'preview-export',
    badge: '03 · PREVIEW & EXPORT',
    headlineLine1: 'Preview first.',
    headlineLine2: 'Export in seconds.',
    subtitle:
      'Inspect results across Settings → Preview → Output before saving, with 1-tap tool chaining.',
    accentGradientClass:
      'text-indigo-600 dark:text-indigo-400',
    badgeClass:
      'bg-indigo-500/10 border-indigo-500/25 text-indigo-700 dark:text-indigo-300',
    washClass: 'bento-wash-indigo',
  },
];

const ChapterHeroVisual: React.FC<{ id: OnboardingChapter['id'] }> = ({ id }) => {
  if (id === 'all-in-one') {
    return (
      <div className="relative w-52 h-44 sm:w-64 sm:h-52 max-h-[27dvh] mx-auto flex items-center justify-center select-none pointer-events-none">
        {/* Soft Theme Radial Halo (pure CSS gradient, GPU compositor safe) */}
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(59,130,246,0.20) 0%, rgba(99,102,241,0.08) 52%, transparent 74%)',
          }}
        />
        <div className="onboarding-hero-float relative flex items-center justify-center">
          {/* Layered Card Stack */}
          <div className="w-32 h-24 sm:w-36 sm:h-28 rounded-2xl glass-card bento-card-wash bento-wash-blue border border-blue-500/30 shadow-xl flex flex-col items-center justify-center gap-2 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
              <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-200">
              169+ Tools
            </div>
          </div>

          {/* Orbiting Format Chips */}
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-10 -top-4 px-2.5 py-1 rounded-full glass-panel border border-blue-500/30 text-[10px] font-mono font-bold text-blue-600 dark:text-blue-300 shadow-sm"
          >
            PDF
          </motion.span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute -right-10 -top-2 px-2.5 py-1 rounded-full glass-panel border border-indigo-500/30 text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-300 shadow-sm"
          >
            PNG
          </motion.span>
          <motion.span
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute -left-8 -bottom-4 px-2.5 py-1 rounded-full glass-panel border border-emerald-500/30 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-300 shadow-sm"
          >
            CALC
          </motion.span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            className="absolute -right-8 -bottom-3 px-2.5 py-1 rounded-full glass-panel border border-slate-300/60 dark:border-slate-700 text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300 shadow-sm"
          >
            ZIP
          </motion.span>
        </div>
      </div>
    );
  }

  if (id === 'private-offline') {
    return (
      <div className="relative w-52 h-44 sm:w-64 sm:h-52 max-h-[27dvh] mx-auto flex items-center justify-center select-none pointer-events-none">
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(16,185,129,0.20) 0%, rgba(6,182,212,0.08) 52%, transparent 74%)',
          }}
        />
        {/* Concentric GPU Pulse Rings */}
        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.92, 1.18, 0.92], opacity: [0.35, 0.08, 0.35] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-emerald-500/35 will-change-transform"
        />
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1.05, 1.32, 1.05], opacity: [0.22, 0.04, 0.22] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-emerald-500/20 will-change-transform"
        />
        <div className="onboarding-hero-float relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-3xl glass-card bento-card-wash bento-wash-emerald border border-emerald-500/35 shadow-xl flex flex-col items-center justify-center gap-1.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
            LOCAL ONLY
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-56 h-44 sm:w-68 sm:h-52 max-h-[27dvh] mx-auto flex items-center justify-center select-none pointer-events-none">
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.20) 0%, rgba(59,130,246,0.08) 52%, transparent 74%)',
        }}
      />
      <div className="onboarding-hero-float relative z-10 flex items-center gap-2 sm:gap-2.5">
        <div className="px-2.5 py-2.5 rounded-2xl glass-card border border-slate-300/70 dark:border-slate-700 flex flex-col items-center gap-1 shadow-md">
          <span className="w-7 h-7 rounded-lg bg-slate-200/80 dark:bg-slate-800 flex items-center justify-center text-[10px] font-mono font-bold text-slate-700 dark:text-slate-200">
            1
          </span>
          <span className="text-[9px] font-mono font-semibold text-slate-500 dark:text-slate-400">
            Settings
          </span>
        </div>
        <ArrowRight className="w-3.5 h-3.5 text-blue-500 shrink-0" />
        <div className="px-3 py-3 rounded-2xl glass-card bento-card-wash bento-wash-indigo border border-indigo-500/35 flex flex-col items-center gap-1 shadow-lg scale-105">
          <span className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </span>
          <span className="text-[9px] font-mono font-bold text-indigo-600 dark:text-indigo-300">
            Preview
          </span>
        </div>
        <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
        <div className="px-2.5 py-2.5 rounded-2xl glass-card bento-card-wash bento-wash-emerald border border-emerald-500/35 flex flex-col items-center gap-1 shadow-md">
          <span className="w-7 h-7 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
            <AnimatedSelfDrawCheckmark size={14} />
          </span>
          <span className="text-[9px] font-mono font-bold text-emerald-600 dark:text-emerald-300">
            Output
          </span>
        </div>
      </div>
    </div>
  );
};

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    deltaX: number;
    lockedAxis: 'x' | 'y' | null;
    rafId: number | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    deltaX: 0,
    lockedAxis: null,
    rafId: null,
  });

  const currentChapter = CHAPTERS[stepIndex];
  const isLastStep = stepIndex === CHAPTERS.length - 1;

  const goToStep = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, nextIndex));
      if (clamped === stepIndex) return;
      setDirection(clamped > stepIndex ? 1 : -1);
      setStepIndex(clamped);
      triggerNativeHaptic('tick');
    },
    [stepIndex]
  );

  const handleNext = useCallback(() => {
    if (isLastStep) {
      triggerNativeHaptic('success');
      onComplete();
      return;
    }
    goToStep(stepIndex + 1);
  }, [isLastStep, onComplete, goToStep, stepIndex]);

  const handleBack = useCallback(() => {
    goToStep(stepIndex - 1);
  }, [goToStep, stepIndex]);

  const handleSkip = useCallback(() => {
    triggerNativeHaptic('tap');
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      else if (e.key === 'ArrowLeft' && stepIndex > 0) handleBack();
      else if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handleBack, handleSkip, stepIndex]);

  const resetStageTransform = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'translate3d(0px, 0, 0)';
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const s = swipeRef.current;
    s.active = true;
    s.pointerId = e.pointerId;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.deltaX = 0;
    s.lockedAxis = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = swipeRef.current;
    if (!s.active || s.pointerId !== e.pointerId) return;
    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (!s.lockedAxis) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        s.lockedAxis = 'x';
      } else if (Math.abs(dy) > 10) {
        s.lockedAxis = 'y';
        s.active = false;
        return;
      } else {
        return;
      }
    }
    const atEdge = (stepIndex === 0 && dx > 0) || (isLastStep && dx < 0);
    s.deltaX = atEdge ? dx * 0.28 : Math.max(-140, Math.min(140, dx));
    if (s.rafId === null) {
      s.rafId = window.requestAnimationFrame(() => {
        s.rafId = null;
        if (stageRef.current) {
          stageRef.current.style.transition = 'none';
          stageRef.current.style.transform = `translate3d(${s.deltaX.toFixed(1)}px, 0, 0)`;
        }
      });
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = swipeRef.current;
    if (!s.active || s.pointerId !== e.pointerId) return;
    s.active = false;
    const dx = s.deltaX;
    s.deltaX = 0;
    resetStageTransform();
    if (s.lockedAxis === 'x' && Math.abs(dx) > 48) {
      if (dx < 0 && !isLastStep) goToStep(stepIndex + 1);
      else if (dx > 0 && stepIndex > 0) goToStep(stepIndex - 1);
    }
  };

  const slideVariants = {
    enter: (dir: 1 | -1) => ({
      opacity: 0,
      x: dir > 0 ? 44 : -44,
      scale: 0.985,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (dir: 1 | -1) => ({
      opacity: 0,
      x: dir > 0 ? -44 : 44,
      scale: 0.985,
    }),
  };

  return (
    <motion.div
      key="fileworks-onboarding"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      data-testid="onboarding-flow"
      className="h-[100dvh] max-h-[100dvh] w-full flex flex-col justify-between overflow-hidden relative bg-[#f6f8fb] dark:bg-[#070b14] text-slate-900 dark:text-slate-100 select-none"
    >
      {/* Top Safe-Area Header */}
      <header className="apk-safe-top-bar relative z-20 shrink-0 px-4 sm:px-6 pt-3 pb-1 flex items-center justify-between max-w-4xl w-full mx-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          <span data-reveal-emblem="onboarding" className="inline-flex shrink-0">
            <FileWorksLogo size="sm" animateEntrance />
          </span>
          <span className="text-sm sm:text-base font-extrabold tracking-tight font-display text-slate-900 dark:text-white truncate">
            FileWorks
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          data-testid="onboarding-skip-button"
          className="px-3.5 py-1.5 rounded-full glass-well hover:border-blue-500/40 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors tactile-press cursor-pointer"
        >
          Skip
        </button>
      </header>

      {/* Center Swipeable Stage */}
      <main
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ touchAction: 'pan-y' }}
        className="flex-1 min-h-0 flex flex-col items-center justify-center px-5 sm:px-8 py-2 max-w-xl w-full mx-auto overflow-hidden"
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentChapter.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            data-testid={`onboarding-slide-${stepIndex + 1}`}
            className="w-full flex flex-col items-center text-center gap-3 sm:gap-5"
          >
            {/* Chapter Visual */}
            <ChapterHeroVisual id={currentChapter.id} />

            {/* Floating Pill Badge Underneath Visual */}
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full border text-[10px] font-mono font-bold tracking-wider uppercase ${currentChapter.badgeClass}`}
            >
              {currentChapter.badge}
            </span>

            {/* Concise Headline & 2-Line Subtitle */}
            <div className="space-y-2 max-w-md mx-auto">
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] font-display text-slate-900 dark:text-white">
                <span className="block">{currentChapter.headlineLine1}</span>
                <span className={`block ${currentChapter.accentGradientClass}`}>
                  {currentChapter.headlineLine2}
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 max-w-sm mx-auto">
                {currentChapter.subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Morphing Progress Dots & Controls */}
      <footer
        style={{ paddingBottom: 'calc(1rem + var(--safe-bottom))' }}
        className="relative z-20 shrink-0 px-5 sm:px-6 pt-2 max-w-md w-full mx-auto space-y-3"
      >
        {/* Morphing Pagination Dots */}
        <div
          role="tablist"
          aria-label="Onboarding chapters"
          className="flex items-center justify-center gap-2"
        >
          {CHAPTERS.map((ch, idx) => {
            const active = idx === stepIndex;
            return (
              <motion.button
                key={ch.id}
                layout
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Chapter ${idx + 1}: ${ch.headlineLine1}`}
                data-testid={`onboarding-dot-${idx}`}
                onClick={() => goToStep(idx)}
                transition={{ type: 'spring', stiffness: 480, damping: 32 }}
                className={`h-2 rounded-full transition-colors cursor-pointer ${
                  active
                    ? 'w-7 bg-blue-600 dark:bg-blue-500 shadow-xs'
                    : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                }`}
              />
            );
          })}
        </div>

        {/* Signature Morphing CTA Row: Slide 1 full-width Next, Slides 2 & 3 Circular Back + Pill CTA */}
        <div className="flex items-center gap-2.5 w-full">
          <AnimatePresence initial={false}>
            {stepIndex > 0 && (
              <motion.button
                key="onboarding-back"
                type="button"
                onClick={handleBack}
                data-testid="onboarding-back-button"
                aria-label="Previous onboarding slide"
                initial={{ opacity: 0, x: -16, scale: 0.72 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -16, scale: 0.72 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-11 h-11 rounded-full glass-card glass-card-hover border border-slate-300/80 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0 tactile-press cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>

          <motion.button
            layout
            type="button"
            onClick={handleNext}
            data-testid={
              isLastStep ? 'onboarding-get-started-button' : 'onboarding-next-button'
            }
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="flex-1 h-11 px-5 rounded-full btn-accent-blue text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg tactile-press cursor-pointer group"
          >
            <span>{isLastStep ? 'Get Started' : 'Next'}</span>
            <ArrowRight className="w-4 h-4 icon-slide-x" />
          </motion.button>
        </div>

        <p className="text-[11px] font-mono text-center text-slate-500 dark:text-slate-400">
          Free guest preview &bull; Sign in to export
        </p>
      </footer>
    </motion.div>
  );
};
