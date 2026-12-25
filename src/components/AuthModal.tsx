import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Sun,
  Moon,
  FileText,
  Image as ImageIcon,
  Calculator,
  Layers,
  ShieldCheck,
  X,
  Smartphone,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { PDF_TOOLS, IMAGE_TOOLS, EXTRA_TOOLS } from '../data/toolsCatalog';
import { AnimatedOrbitalLogo, AnimatedCircularIcon } from './AnimatedMotion';
import { detectPlatformMode, getCanonicalBrowserLoginUrl } from '../utils/platformRuntime';

const TOTAL_STUDIO_TOOLS_COUNT = PDF_TOOLS.length + IMAGE_TOOLS.length + EXTRA_TOOLS.length;

interface AuthGateOrModalProps {
  mode?: 'fullscreen-gate' | 'modal';
  isDark: boolean;
  promptMessage?: string | null;
  onToggleTheme?: () => void;
  onClose?: () => void;
  onSuccessToast?: (msg: string) => void;
}

function computePasswordStrength(pw: string): {
  level: 0 | 1 | 2 | 3;
  label: string;
  toneClass: string;
} {
  if (!pw) {
    return { level: 0, label: 'Minimum 6 characters', toneClass: 'text-slate-400' };
  }
  if (pw.length < 6) {
    return { level: 1, label: 'Too short (min 6 characters)', toneClass: 'text-rose-500' };
  }
  const hasLetters = /[a-zA-Z]/.test(pw);
  const hasNumbers = /\d/.test(pw);
  const hasSpecialOrMixed = /[^a-zA-Z0-9]/.test(pw) || (/[a-z]/.test(pw) && /[A-Z]/.test(pw));
  if (pw.length >= 10 && hasLetters && hasNumbers && hasSpecialOrMixed) {
    return { level: 3, label: 'Strong password', toneClass: 'text-emerald-500' };
  }
  if (pw.length >= 6 && hasLetters && hasNumbers) {
    return { level: 2, label: 'Good (letters + numbers)', toneClass: 'text-amber-500' };
  }
  return { level: 1, label: 'Fair (add numbers or symbols)', toneClass: 'text-amber-500' };
}

export const AuthModal: React.FC<AuthGateOrModalProps> = ({
  mode = 'fullscreen-gate',
  isDark,
  promptMessage,
  onToggleTheme,
  onClose,
  onSuccessToast,
}) => {
  const {
    isFirebaseConfigured,
    enterGuestMode,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    resetPassword,
    refreshAuthSession,
  } = useAuth();

  const isTwaRuntime = detectPlatformMode() === 'twa';
  const [showDirectFormInTwa, setShowDirectFormInTwa] = useState<boolean>(false);
  const [syncingTwaSession, setSyncingTwaSession] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    if (mode !== 'modal' || !onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  const pwStrength = computePasswordStrength(password);

  const handleTwaSyncCheck = async () => {
    setSyncingTwaSession(true);
    setErrorMsg(null);
    try {
      const synced = await refreshAuthSession();
      if (synced) {
        onSuccessToast?.(`Unlocked Chrome profile: ${synced.displayName || synced.email}`);
        onClose?.();
      } else {
        setInfoMsg(
          'No active Chrome browser session found yet. Sign in on the Forma Studio website tab first, then return here.'
        );
      }
    } finally {
      setSyncingTwaSession(false);
    }
  };

  const handleTabSwitch = (nextTab: 'signin' | 'signup' | 'forgot') => {
    setActiveTab(nextTab);
    setErrorMsg(null);
    setInfoMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    setSubmitting(true);

    try {
      if (activeTab === 'signin') {
        const signedInUser = await signInWithEmail(email, password);
        onSuccessToast?.(`Welcome back, ${signedInUser.displayName || signedInUser.email}!`);
        onClose?.();
      } else if (activeTab === 'signup') {
        const createdUser = await signUpWithEmail(email, password, displayName);
        onSuccessToast?.(`Account created for ${createdUser.displayName || createdUser.email}!`);
        onClose?.();
      } else {
        const message = await resetPassword(email);
        setInfoMsg(message);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setSubmitting(true);
    try {
      const signedInUser = await signInWithGoogle();
      if (signedInUser) {
        onSuccessToast?.(`Signed in as ${signedInUser.displayName || signedInUser.email}`);
        onClose?.();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Google Sign-In failed. Please try Email & Password above.');
    } finally {
      setSubmitting(false);
    }
  };

  const cardContent = (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      className="w-full max-w-md glass-card glass-specular rounded-2xl overflow-hidden shadow-2xl"
    >
      {promptMessage && mode === 'modal' && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-3 mt-3 px-3.5 py-2 rounded-full liquid-glass-pill-blue flex items-center justify-center gap-2 text-xs font-semibold text-center"
        >
          <Lock className="w-3.5 h-3.5 shrink-0 icon-spring" />
          <span className="truncate">{promptMessage}</span>
        </motion.div>
      )}
      {/* Card Header */}
      <div className="px-4 sm:px-5 pt-4 pb-3.5 border-b border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="mt-0.5 shrink-0">
            <AnimatedOrbitalLogo size="md" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
              <span>FORMA STUDIO WORKSTATION</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeTab}
                initial={{ opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -5 }}
                transition={{ duration: 0.16 }}
                className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5 font-display leading-snug"
              >
                {activeTab === 'signin'
                  ? 'Sign in to your workspace'
                  : activeTab === 'signup'
                  ? 'Create your studio account'
                  : 'Reset your password'}
              </motion.h1>
            </AnimatePresence>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
              Isolated per-user storage for all {TOTAL_STUDIO_TOOLS_COUNT} PDF, Image &amp; Calculator tools
            </p>
          </div>
        </div>
        {mode === 'modal' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication modal"
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
          >
            <X className="w-4 h-4 icon-spring" />
          </button>
        )}
      </div>

      {/* Mode Switch Tabs with Smooth Sliding Liquid Glass Pill */}
      {(!isTwaRuntime || showDirectFormInTwa) && activeTab !== 'forgot' && (
        <div className="px-4 sm:px-5 pt-3">
          <div className="grid grid-cols-2 gap-1 p-1 glass-well rounded-xl relative">
            <button
              type="button"
              onClick={() => handleTabSwitch('signin')}
              className={`relative isolate py-1.5 text-xs font-semibold rounded-lg transition-colors z-10 ${
                activeTab === 'signin'
                  ? 'font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {activeTab === 'signin' && (
                <motion.span
                  layoutId="auth-tab-pill"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 liquid-glass-pill-blue rounded-lg -z-10 pointer-events-none"
                />
              )}
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('signup')}
              className={`relative isolate py-1.5 text-xs font-semibold rounded-lg transition-colors z-10 ${
                activeTab === 'signup'
                  ? 'font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {activeTab === 'signup' && (
                <motion.span
                  layoutId="auth-tab-pill"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 liquid-glass-pill-blue rounded-lg -z-10 pointer-events-none"
                />
              )}
              <span>Create Account</span>
            </button>
          </div>
        </div>
      )}

      <div className="p-4 sm:p-5 space-y-3">
        {isTwaRuntime && !showDirectFormInTwa ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            data-testid="twa-browser-login-gate"
            className="space-y-3"
          >
            <div className="p-3.5 glass-well rounded-2xl border border-blue-500/25 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <AnimatedCircularIcon icon={Smartphone} tone="blue" size="sm" />
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white font-display">
                      Android APK · Browser-Synced Login
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                      True TWA Shared Session
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Please log in on the Forma Studio website in your browser first—once logged in there, the APK will automatically unlock with your full profile.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-1">
                <a
                  href={getCanonicalBrowserLoginUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="twa-browser-login-button"
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white btn-accent-blue rounded-xl flex items-center justify-center gap-2 transition-all group"
                >
                  <ExternalLink className="w-3.5 h-3.5 icon-spring" />
                  <span>Login via Website Browser</span>
                  <ArrowRight className="w-3.5 h-3.5 icon-slide-x" />
                </a>

                <button
                  type="button"
                  onClick={handleTwaSyncCheck}
                  disabled={syncingTwaSession}
                  data-testid="twa-sync-session-button"
                  className="w-full py-2 px-4 glass-card hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 group"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-emerald-500 ${syncingTwaSession ? 'animate-spin' : 'icon-spring'}`} />
                  <span>{syncingTwaSession ? 'Checking Chrome Session...' : 'Sync Chrome Session Now'}</span>
                </button>
              </div>
            </div>

            {infoMsg && (
              <div
                role="status"
                className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{infoMsg}</span>
              </div>
            )}

            {mode === 'fullscreen-gate' && (
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    enterGuestMode();
                    onSuccessToast?.('Entered Guest Mode (Preview Only)');
                  }}
                  data-testid="guest-mode-button"
                  className="w-full py-2.5 px-4 glass-well hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all group"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 icon-spring" />
                  <span>Guest Mode (Preview Only)</span>
                </button>
              </div>
            )}

            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowDirectFormInTwa(true)}
                className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 underline transition-colors"
              >
                Or continue with direct sign-in options here
              </button>
            </div>
          </motion.div>
        ) : (
          <>
        {!isFirebaseConfigured && (
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 rounded-xl text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Firebase Environment Configuration Notice</div>
              <p className="mt-0.5 text-[11px] opacity-90">
                Set <code className="font-mono">VITE_FIREBASE_API_KEY</code> and{' '}
                <code className="font-mono">VITE_FIREBASE_PROJECT_ID</code> in{' '}
                <code className="font-mono">.env</code> to connect external Firebase projects.
              </p>
            </div>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2.5"
          >
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div
            role="status"
            className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>{infoMsg}</span>
          </div>
        )}

        {/* 1. Email & Password Form (Top of Auth Card) */}
        <AnimatePresence mode="wait">
          <motion.form
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            onSubmit={handleSubmit}
            className="space-y-2.5"
          >
            {activeTab === 'signup' && (
              <div>
                <label
                  htmlFor="auth-display-name"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
                >
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-display-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter name..."
                    required
                    className="w-full glass-well rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email..."
                  required
                  autoComplete="email"
                  className="w-full glass-well rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                />
              </div>
            </div>

            {activeTab !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Password
                  </label>
                  {activeTab === 'signin' && (
                    <button
                      type="button"
                      onClick={() => handleTabSwitch('forgot')}
                      className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={activeTab === 'signup' ? 'At least 6 characters' : '••••••••'}
                    required
                    minLength={6}
                    autoComplete={activeTab === 'signup' ? 'new-password' : 'current-password'}
                    className="w-full glass-well rounded-xl pl-9 pr-9 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 group"
                  >
                    {showPassword ? (
                      <EyeOff className="w-3.5 h-3.5 icon-spring" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 icon-spring" />
                    )}
                  </button>
                </div>

                {activeTab === 'signup' && (
                  <div className="mt-2 space-y-1">
                    <div className="grid grid-cols-3 gap-1.5">
                      {[1, 2, 3].map((bar) => (
                        <div
                          key={bar}
                          className={`h-1 rounded-full transition-colors ${
                            pwStrength.level >= bar
                              ? pwStrength.level === 3
                                ? 'bg-emerald-500'
                                : pwStrength.level === 2
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                    <div className={`text-[10px] font-mono ${pwStrength.toneClass}`}>
                      {pwStrength.label}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2 px-4 btn-accent-blue disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 group"
            >
              <span>
                {submitting
                  ? 'Authenticating...'
                  : activeTab === 'signin'
                  ? 'Sign In to Forma Studio'
                  : activeTab === 'signup'
                  ? 'Create Account & Open Studio'
                  : 'Send Password Reset Email'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 icon-slide-x" />
            </button>

            {activeTab === 'forgot' && (
              <button
                type="button"
                onClick={() => handleTabSwitch('signin')}
                className="w-full py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                Back to Sign In
              </button>
            )}
          </motion.form>
        </AnimatePresence>

        {/* 2. Single-Line Horizontal Divider + 3. Google Sign-In Button + 4. Guest Mode Button */}
        {activeTab !== 'forgot' && (
          <>
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 whitespace-nowrap shrink-0">
                OR
              </span>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={submitting}
              className="w-full py-2 px-4 glass-well hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 group"
            >
              <svg className="w-4 h-4 shrink-0 icon-spring" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99-3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            {mode === 'fullscreen-gate' && (
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    enterGuestMode();
                    onSuccessToast?.('Entered Guest Mode (Preview Only)');
                  }}
                  disabled={submitting}
                  data-testid="guest-mode-button"
                  className="w-full py-2 px-4 glass-well hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 group"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 icon-spring" />
                  <span>Guest Mode (Preview Only)</span>
                </button>
                <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-snug">
                  Explore the full interface &amp; tools. Sign in required to run, download, save, or copy results.
                </p>
              </div>
            )}
            {isTwaRuntime && showDirectFormInTwa && (
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowDirectFormInTwa(false)}
                  className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Back to Browser-Synced TWA Gate
                </button>
              </div>
            )}
          </>
        )}
          </>
        )}
      </div>

      {/* Footer Security & Per-User Scope Note + Public Privacy & Terms Links */}
      <div className="px-5 sm:px-6 py-3 bg-slate-50/80 dark:bg-slate-950/60 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span>Strict per-user isolated workspace</span>
          <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 whitespace-nowrap shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>UID-Isolated Workspace</span>
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-1.5 border-t border-slate-200/70 dark:border-slate-800/70 text-[11px]">
          <span className="text-slate-400 dark:text-slate-500">
            100% Local Browser Processing
          </span>
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="./privacy.html"
              className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <a
              href="./terms.html"
              className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors whitespace-nowrap"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (mode === 'modal') {
    return (
      <div
        className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label="Forma Studio Authentication"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose?.();
        }}
      >
        {cardContent}
      </div>
    );
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen relative text-slate-900 dark:text-slate-100 flex flex-col justify-between p-3 sm:p-5 overflow-x-hidden">
        <div className="studio-backdrop">
          <div className="studio-orb w-[32rem] h-[32rem] bg-blue-400/15 dark:bg-blue-600/18 -top-24 -left-24" />
          <div
            className="studio-orb w-[28rem] h-[28rem] bg-indigo-400/15 dark:bg-indigo-600/16 bottom-0 -right-20"
            style={{ animationDelay: '-7s' }}
          />
        </div>

        {/* Compact Floating Top Bar on Login Gate */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-6xl w-full mx-auto flex items-center justify-between gap-2 py-2 px-3 sm:px-4 rounded-2xl glass-panel border"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <AnimatedOrbitalLogo size="sm" />
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 font-display">
              Forma Studio
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden md:inline truncate">
              · Unified Document, Image &amp; Engineering Workstation
            </span>
          </div>
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to Daylight Mode' : 'Switch to Dark Studio Mode'}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 glass-well hover:bg-white dark:hover:bg-slate-800 rounded-xl flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 group"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0 icon-spring" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-slate-600 shrink-0 icon-spring" />
              )}
              <span className="hidden xs:inline sm:inline">
                {isDark ? 'Daylight Mode' : 'Dark Studio'}
              </span>
            </button>
          )}
        </motion.header>

        {/* Center Main Gate */}
        <main className="max-w-5xl w-full mx-auto my-auto py-3 sm:py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-7 items-center">
          {/* Mobile Compact Showcase Pill Strip (< 1024px) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="lg:hidden text-center space-y-2 pt-0.5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-well text-[10px] font-mono text-blue-600 dark:text-blue-400">
              <span className="inline-flex rounded-full h-1.5 w-1.5 bg-blue-500" />
              <span>{TOTAL_STUDIO_TOOLS_COUNT} LOCAL STUDIO TOOLS</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug font-display px-2">
              PDF, Image &amp; Engineering Calculators in One Studio.
            </h2>
            <div className="flex items-center justify-center gap-1.5 flex-wrap px-2">
              <span className="px-2.5 py-0.5 rounded-full glass-well text-[10px] font-mono text-blue-600 dark:text-blue-400">
                {PDF_TOOLS.length} PDF
              </span>
              <span className="px-2.5 py-0.5 rounded-full glass-well text-[10px] font-mono text-indigo-600 dark:text-indigo-400">
                {IMAGE_TOOLS.length} Image
              </span>
              <span className="px-2.5 py-0.5 rounded-full glass-well text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                {EXTRA_TOOLS.length} Calc
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:flex-col lg:col-span-6 space-y-3.5"
          >
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full glass-well text-[10px] font-mono text-blue-600 dark:text-blue-400">
              <span className="inline-flex rounded-full h-1.5 w-1.5 bg-blue-500" />
              <span>LOCAL WORKSTATION GATE</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight font-display">
              {TOTAL_STUDIO_TOOLS_COUNT} Precision Tools Across PDF, Image &amp; Engineering Calculators.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Sign in with Email &amp; Password or Google to unlock your isolated Forma Studio workspace, or explore cleanly in Guest Mode before signing in.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-0.5">
              {[
                {
                  icon: FileText,
                  title: `PDF Studio (${PDF_TOOLS.length})`,
                  desc: 'Merge, Split, Bates Stamp, Exhibit Stickers, Invoice Builder, AES Encrypt & Viewer.',
                  tone: 'blue' as const,
                },
                {
                  icon: ImageIcon,
                  title: `Image Studio (${IMAGE_TOOLS.length})`,
                  desc: 'Batch Resize/Crop, 312 LUT Presets, Binary/Base64/ASCII, LSB Stego & QR Studio.',
                  tone: 'indigo' as const,
                },
                {
                  icon: Calculator,
                  title: `Calc & Convert (${EXTRA_TOOLS.length})`,
                  desc: 'Loan EMI, ROI & Margin, Binary/Hex/Morse/Ciphers, Base64/Unicode & 2D Graphing.',
                  tone: 'emerald' as const,
                },
                {
                  icon: Layers,
                  title: 'Pipelines & Vault',
                  desc: 'Save multi-step pipelines, pin favorite tools, and resume across sessions.',
                  tone: 'amber' as const,
                },
              ].map((feat, idx) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.28 }}
                  className="p-3.5 glass-card glass-card-hover rounded-2xl group"
                >
                  <div className="flex items-center gap-2.5 text-xs font-bold text-slate-900 dark:text-white">
                    <AnimatedCircularIcon icon={feat.icon} tone={feat.tone} size="sm" />
                    <span className="leading-snug">{feat.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-snug">
                    {feat.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">{cardContent}</div>
        </main>

        <footer className="max-w-6xl w-full mx-auto py-2.5 px-4 rounded-2xl glass-panel border text-xs text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            Forma Studio — {TOTAL_STUDIO_TOOLS_COUNT} Total Tools ({PDF_TOOLS.length} PDF · {IMAGE_TOOLS.length} Image · {EXTRA_TOOLS.length} Calculator &amp; Converter)
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2.5 font-mono text-[11px]">
            <span>100% Local Browser Processing · UID-Isolated Workspace</span>
            <span aria-hidden="true">·</span>
            <a
              href="./privacy.html"
              className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="./terms.html"
              className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors whitespace-nowrap"
            >
              Terms of Service
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};
