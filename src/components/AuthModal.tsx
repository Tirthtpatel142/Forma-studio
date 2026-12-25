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
  Check,
  ChevronLeft,
  ShieldCheck,
  X,
  Smartphone,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  FormaLogo,
  AnimatedCircularIcon,
  AnimatedSelfDrawCheckmark,
  LiquidThemeBubbleSwitch,
} from './AnimatedMotion';
import {
  detectPlatformMode,
  getCanonicalBrowserLoginUrl,
  type ThemeMode,
} from '../utils/platformRuntime';

interface AuthGateOrModalProps {
  mode?: 'fullscreen-gate' | 'modal';
  isDark: boolean;
  themeMode?: ThemeMode;
  promptMessage?: string | null;
  onToggleTheme?: () => void;
  onChangeThemeMode?: (mode: ThemeMode) => void;
  onClose?: () => void;
  onSuccessToast?: (msg: string) => void;
}

const REMEMBER_EMAIL_STORAGE_KEY = 'forma_studio_remember_email_v1';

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
  const hasSpecialOrMixed =
    /[^a-zA-Z0-9]/.test(pw) || (/[a-z]/.test(pw) && /[A-Z]/.test(pw));
  if (pw.length >= 10 && hasLetters && hasNumbers && hasSpecialOrMixed) {
    return { level: 3, label: 'Strong password', toneClass: 'text-emerald-500' };
  }
  if (pw.length >= 6 && hasLetters && hasNumbers) {
    return { level: 2, label: 'Good (letters + numbers)', toneClass: 'text-amber-500' };
  }
  return { level: 1, label: 'Fair (add numbers or symbols)', toneClass: 'text-amber-500' };
}

const GoogleMark: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={`${className} shrink-0 icon-spring`} viewBox="0 0 24 24" aria-hidden="true">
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
);

/**
 * Silky Layered Theme-Matched Flowing Liquid Waves SVG Backdrop
 */
const FlowingLiquidWavesSvg: React.FC<{ subtle?: boolean }> = ({ subtle = false }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden select-none"
  >
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      className={`absolute bottom-0 left-[-6%] w-[112%] ${
        subtle ? 'h-[62%] opacity-65' : 'h-[48%] opacity-75 dark:opacity-55'
      } liquid-wave-layer`}
    >
      <path
        d="M0,180 C240,95 480,265 720,185 C960,105 1200,255 1440,170 L1440,420 L0,420 Z"
        fill={subtle ? 'rgba(255,255,255,0.12)' : 'rgba(59,130,246,0.10)'}
      />
    </svg>
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      className={`absolute bottom-0 left-[-6%] w-[112%] ${
        subtle ? 'h-[46%] opacity-75' : 'h-[36%] opacity-85 dark:opacity-65'
      } liquid-wave-layer-slow`}
    >
      <path
        d="M0,220 C310,305 560,120 860,210 C1120,285 1280,150 1440,225 L1440,420 L0,420 Z"
        fill={subtle ? 'rgba(147,197,253,0.16)' : 'rgba(79,70,229,0.09)'}
      />
    </svg>
  </div>
);

export const AuthModal: React.FC<AuthGateOrModalProps> = ({
  mode = 'fullscreen-gate',
  isDark,
  themeMode,
  promptMessage,
  onToggleTheme,
  onChangeThemeMode,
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
  const [email, setEmail] = useState(() => {
    try {
      return window.localStorage?.getItem(REMEMBER_EMAIL_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [rememberMe, setRememberMe] = useState(() => {
    try {
      return Boolean(window.localStorage?.getItem(REMEMBER_EMAIL_STORAGE_KEY));
    } catch {
      return true;
    }
  });
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authStage, setAuthStage] = useState<'idle' | 'waiting' | 'entered'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const resolvedThemeMode: ThemeMode = themeMode ?? (isDark ? 'dark' : 'light');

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
  const hasConfirmInput = confirmPassword.length > 0;
  const passwordsMatch = password === confirmPassword;

  const persistRememberEmail = (cleanEmail: string) => {
    try {
      if (rememberMe && cleanEmail.trim()) {
        window.localStorage?.setItem(REMEMBER_EMAIL_STORAGE_KEY, cleanEmail.trim());
      } else {
        window.localStorage?.removeItem(REMEMBER_EMAIL_STORAGE_KEY);
      }
    } catch {
      // ignore storage failure
    }
  };

  const handleTabSwitch = (nextTab: 'signin' | 'signup' | 'forgot') => {
    setActiveTab(nextTab);
    setErrorMsg(null);
    setInfoMsg(null);
  };

  const handleTwaSyncCheck = async () => {
    setSyncingTwaSession(true);
    setErrorMsg(null);
    try {
      const synced = await refreshAuthSession();
      if (synced) {
        setAuthStage('entered');
        await new Promise((r) => setTimeout(r, 340));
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (activeTab === 'signup' && password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify Confirm Password.');
      return;
    }

    setSubmitting(true);
    setAuthStage('waiting');

    try {
      if (activeTab === 'signin') {
        persistRememberEmail(email);
        const signedInUser = await signInWithEmail(email, password);
        setAuthStage('entered');
        await new Promise((r) => setTimeout(r, 360));
        onSuccessToast?.(`Welcome back, ${signedInUser.displayName || signedInUser.email}!`);
        onClose?.();
      } else if (activeTab === 'signup') {
        persistRememberEmail(email);
        const createdUser = await signUpWithEmail(email, password, displayName);
        setAuthStage('entered');
        await new Promise((r) => setTimeout(r, 360));
        onSuccessToast?.(`Account created for ${createdUser.displayName || createdUser.email}!`);
        onClose?.();
      } else {
        const message = await resetPassword(email);
        setAuthStage('idle');
        setInfoMsg(message);
      }
    } catch (err: any) {
      setAuthStage('idle');
      setErrorMsg(err?.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setSubmitting(true);
    setAuthStage('waiting');
    try {
      const signedInUser = await signInWithGoogle();
      if (signedInUser) {
        setAuthStage('entered');
        await new Promise((r) => setTimeout(r, 360));
        onSuccessToast?.(`Signed in as ${signedInUser.displayName || signedInUser.email}`);
        onClose?.();
      } else {
        setAuthStage('idle');
      }
    } catch (err: any) {
      setAuthStage('idle');
      setErrorMsg(err?.message || 'Google Sign-In failed. Please try Email & Password below.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderFeedbackAlerts = () => (
    <>
      {!isFirebaseConfigured && (
        <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 rounded-xl text-[11px] text-amber-800 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
          <span>Local fallback Auth active cleanly — set Firebase env vars in `.env` for cloud sync.</span>
        </div>
      )}
      {errorMsg && (
        <div
          role="alert"
          className="p-2.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-[11px] text-rose-800 dark:text-rose-200 flex items-start gap-2"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}
      {infoMsg && (
        <div
          role="status"
          className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-[11px] text-emerald-800 dark:text-emerald-200 flex items-start gap-2"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
          <span>{infoMsg}</span>
        </div>
      )}
    </>
  );

  const renderSignInOrForgotForm = () => (
    <div className="space-y-2.5">
      {isTwaRuntime && !showDirectFormInTwa ? (
        <div data-testid="twa-browser-login-gate" className="space-y-3">
          <div className="p-3 glass-well rounded-2xl border border-blue-500/25 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <AnimatedCircularIcon icon={Smartphone} tone="blue" size="sm" />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white font-display">
                    Android APK · Browser Sync
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                    True TWA
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Sign in via Forma Studio in Chrome first to unlock your full profile automatically.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <a
                href={getCanonicalBrowserLoginUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="twa-browser-login-button"
                className="w-full py-2 px-4 text-xs font-semibold text-white btn-accent-blue rounded-xl flex items-center justify-center gap-2 group"
              >
                <ExternalLink className="w-3.5 h-3.5 icon-spring" />
                <span>Login via Website Browser</span>
              </a>
              <button
                type="button"
                onClick={handleTwaSyncCheck}
                disabled={syncingTwaSession}
                data-testid="twa-sync-session-button"
                className="w-full py-2 px-4 glass-well hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-emerald-500 ${syncingTwaSession ? 'animate-spin' : ''}`}
                />
                <span>{syncingTwaSession ? 'Checking Chrome Session...' : 'Sync Chrome Session'}</span>
              </button>
            </div>
          </div>

          {mode === 'fullscreen-gate' && (
            <button
              type="button"
              onClick={() => {
                enterGuestMode();
                onSuccessToast?.('Entered Guest Mode (Preview Only)');
              }}
              data-testid="guest-mode-button"
              className="w-full py-2 px-4 glass-well hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all"
            >
              <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>Continue in Guest Mode (Preview Only)</span>
            </button>
          )}

          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowDirectFormInTwa(true)}
              className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 underline"
            >
              Or use direct sign-in form
            </button>
          </div>
        </div>
      ) : (
        <>
          {activeTab !== 'forgot' && (
            <>
              {/* Google Sign-In + Directly Below: Guest Mode (Preview Only) */}
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={submitting}
                  className="w-full py-2 px-3.5 glass-well hover:bg-white dark:hover:bg-slate-800 hover:-translate-y-0.5 text-slate-800 dark:text-slate-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-2.5 transition-all disabled:opacity-50 group tactile-press shadow-2xs"
                >
                  <GoogleMark />
                  <span>Continue with Google</span>
                </button>

                {mode === 'fullscreen-gate' && (
                  <button
                    type="button"
                    onClick={() => {
                      enterGuestMode();
                      onSuccessToast?.('Entered Guest Mode (Preview Only)');
                    }}
                    disabled={submitting}
                    data-testid="guest-mode-button"
                    className="w-full py-2 px-3.5 glass-well hover:bg-white dark:hover:bg-slate-800 hover:-translate-y-0.5 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 group tactile-press"
                  >
                    <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 icon-spring" />
                    <span>Continue in Guest Mode (Preview Only)</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5 py-0.5">
                <div className="h-px flex-1 bg-slate-200/80 dark:bg-slate-800" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 whitespace-nowrap shrink-0">
                  OR CONTINUE WITH EMAIL
                </span>
                <div className="h-px flex-1 bg-slate-200/80 dark:bg-slate-800" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div>
              <label
                htmlFor="auth-email"
                className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                Email Address
              </label>
              <div className="relative liquid-input-shell glass-well rounded-xl flex items-center group">
                <Mail className="w-3.5 h-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors ml-3 shrink-0" />
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email..."
                  required
                  autoComplete="email"
                  className="w-full bg-transparent px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {activeTab !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="auth-password"
                    className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => handleTabSwitch('forgot')}
                    className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative liquid-input-shell glass-well rounded-xl flex items-center group">
                  <Lock className="w-3.5 h-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors ml-3 shrink-0" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    autoComplete="current-password"
                    className="w-full bg-transparent px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="p-1.5 mr-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-3.5 h-3.5 icon-spring" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 icon-spring" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'signin' && (
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none group">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={rememberMe}
                    aria-label="Remember me"
                    onClick={() => setRememberMe((r) => !r)}
                    className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                      rememberMe
                        ? 'bg-blue-600 border-blue-500 text-white shadow-xs scale-100'
                        : 'glass-well border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    <motion.span
                      initial={false}
                      animate={{ scale: rememberMe ? 1 : 0, opacity: rememberMe ? 1 : 0 }}
                      transition={{ type: 'spring', stiffness: 520, damping: 28 }}
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </motion.span>
                  </button>
                  <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                    Remember me
                  </span>
                </label>
                {isTwaRuntime && showDirectFormInTwa && (
                  <button
                    type="button"
                    onClick={() => setShowDirectFormInTwa(false)}
                    className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Back to TWA Gate
                  </button>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 btn-accent-blue disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 group tactile-press"
            >
              <span>
                {submitting
                  ? 'Please wait...'
                  : activeTab === 'forgot'
                  ? 'Send Reset Link'
                  : 'Sign In to Studio'}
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
          </form>
        </>
      )}
    </div>
  );

  const renderSignUpForm = () => (
    <div className="space-y-2.5">
      <form onSubmit={handleSubmit} className="space-y-2">
        <div>
          <label
            htmlFor="auth-signup-name"
            className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Full Name
          </label>
          <div className="relative liquid-input-shell glass-well rounded-xl flex items-center group">
            <UserIcon className="w-3.5 h-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors ml-3 shrink-0" />
            <input
              id="auth-signup-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Enter your name..."
              required
              className="w-full bg-transparent px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="auth-signup-email"
            className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Email Address
          </label>
          <div className="relative liquid-input-shell glass-well rounded-xl flex items-center group">
            <Mail className="w-3.5 h-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors ml-3 shrink-0" />
            <input
              id="auth-signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email..."
              required
              autoComplete="email"
              className="w-full bg-transparent px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="auth-signup-password"
            className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Password
          </label>
          <div className="relative liquid-input-shell glass-well rounded-xl flex items-center group">
            <Lock className="w-3.5 h-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors ml-3 shrink-0" />
            <input
              id="auth-signup-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full bg-transparent px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="p-1.5 mr-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-3.5 h-3.5 icon-spring" />
              ) : (
                <Eye className="w-3.5 h-3.5 icon-spring" />
              )}
            </button>
          </div>
          {password.length > 0 && (
            <div className="mt-1 space-y-0.5">
              <div className="grid grid-cols-3 gap-1">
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

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="auth-signup-confirm"
              className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300"
            >
              Confirm Password
            </label>
            {hasConfirmInput && (
              <span
                className={`text-[10px] font-mono font-semibold ${
                  passwordsMatch ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                }`}
              >
                {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
              </span>
            )}
          </div>
          <div className="relative liquid-input-shell glass-well rounded-xl flex items-center group">
            <Lock className="w-3.5 h-3.5 text-slate-400 group-focus-within:text-blue-500 transition-colors ml-3 shrink-0" />
            <input
              id="auth-signup-confirm"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password..."
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full bg-transparent px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((s) => !s)}
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              className="p-1.5 mr-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-3.5 h-3.5 icon-spring" />
              ) : (
                <Eye className="w-3.5 h-3.5 icon-spring" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || (hasConfirmInput && !passwordsMatch)}
          className="w-full py-2.5 px-4 btn-accent-indigo disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 group tactile-press mt-1"
        >
          <span>{submitting ? 'Please wait...' : 'Create Free Account'}</span>
          <ArrowRight className="w-3.5 h-3.5 icon-slide-x" />
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={submitting}
          className="py-1.5 px-2.5 glass-well hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
        >
          <GoogleMark className="w-3.5 h-3.5" />
          <span>Google</span>
        </button>
        {mode === 'fullscreen-gate' && (
          <button
            type="button"
            onClick={() => {
              enterGuestMode();
              onSuccessToast?.('Entered Guest Mode (Preview Only)');
            }}
            disabled={submitting}
            className="py-1.5 px-2.5 glass-well hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
          >
            <Eye className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>Guest Preview</span>
          </button>
        )}
      </div>
    </div>
  );

  // Compact Dual-Mode Card: Desktop Split-Pane + Mobile Rising Liquid-Glass Sheet
  const authCardBody = (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.54, scaleY: 0.28, y: 18, borderRadius: 999 }}
      animate={{ opacity: 1, scaleX: 1, scaleY: 1, y: 0, borderRadius: 24 }}
      transition={{
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative w-full ${
        mode === 'modal' ? 'max-w-md' : 'max-w-[820px]'
      } glass-card glass-specular rounded-3xl overflow-hidden shadow-2xl border border-slate-200/85 dark:border-slate-700/70`}
    >
      {/* Subtle Liquid Glass Capsule Ripple Sheen on Morph Reveal */}
      <motion.span
        aria-hidden="true"
        initial={{ x: '-120%', opacity: 0.7 }}
        animate={{ x: '160%', opacity: 0 }}
        transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 dark:via-blue-400/15 to-transparent skew-x-[-18deg] z-30"
      />

      {/* Smooth "Please wait..." -> "You are in" Overlay Morph */}
      <AnimatePresence>
        {authStage !== 'idle' && (
          <motion.div
            key={authStage}
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(14px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0 z-40 bg-white/85 dark:bg-slate-950/88 flex flex-col items-center justify-center gap-3 p-6 text-center"
          >
            {authStage === 'waiting' ? (
              <>
                <FormaLogo size="lg" isLoading />
                <div className="text-sm font-bold text-slate-900 dark:text-white font-display">
                  Please wait...
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Preparing your isolated Forma Studio workspace
                </div>
              </>
            ) : (
              <>
                <AnimatedSelfDrawCheckmark size={42} />
                <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 font-display">
                  You are in
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Unlocking all 169 local studio tools...
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {promptMessage && mode === 'modal' && (
        <div className="mx-3.5 mt-3 px-3.5 py-1.5 rounded-full liquid-glass-pill-blue flex items-center justify-center gap-2 text-xs font-semibold text-center">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{promptMessage}</span>
        </div>
      )}

      {mode === 'modal' && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute top-3 right-3 z-30 p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-full glass-well transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* =================================================================
          MOBILE (< 768px OR modal): Vertical Wave-Curtain Header + Rising Glass Form
         ================================================================= */}
      <div className={mode === 'modal' ? 'block' : 'md:hidden'}>
        {/* Vertical Wave-Curtain Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 text-white px-4 py-4">
          <FlowingLiquidWavesSvg subtle />
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {activeTab !== 'signin' ? (
                <button
                  type="button"
                  onClick={() => handleTabSwitch('signin')}
                  aria-label="Back to Sign In"
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 flex items-center justify-center shrink-0 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : (
                <FormaLogo size="sm" animateEntrance />
              )}
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-blue-100/90">
                  Forma Studio
                </div>
                <h1 className="text-base font-bold font-display leading-tight truncate">
                  {activeTab === 'signin'
                    ? 'Welcome Back'
                    : activeTab === 'signup'
                    ? 'Create Account'
                    : 'Reset Password'}
                </h1>
              </div>
            </div>
          </div>

          {(!isTwaRuntime || showDirectFormInTwa) && activeTab !== 'forgot' && (
            <div className="relative z-10 grid grid-cols-2 gap-1 p-1 mt-3 rounded-full bg-slate-950/25 border border-white/20 backdrop-blur-md">
              <button
                type="button"
                onClick={() => handleTabSwitch('signin')}
                className={`relative isolate py-1 text-xs font-semibold rounded-full transition-colors z-10 ${
                  activeTab === 'signin' ? 'text-blue-900 font-bold' : 'text-white/85 hover:text-white'
                }`}
              >
                {activeTab === 'signin' && (
                  <motion.span
                    layoutId={`auth-mobile-pill-${mode}`}
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-white rounded-full -z-10 pointer-events-none shadow-sm"
                  />
                )}
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch('signup')}
                className={`relative isolate py-1 text-xs font-semibold rounded-full transition-colors z-10 ${
                  activeTab === 'signup' ? 'text-blue-900 font-bold' : 'text-white/85 hover:text-white'
                }`}
              >
                {activeTab === 'signup' && (
                  <motion.span
                    layoutId={`auth-mobile-pill-${mode}`}
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 bg-white rounded-full -z-10 pointer-events-none shadow-sm"
                  />
                )}
                <span>Create Account</span>
              </button>
            </div>
          )}
        </div>

        {/* Rising Liquid-Glass Form Sheet */}
        <motion.div
          key={`${activeTab}-mobile`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="p-4 sm:p-5 space-y-2.5"
        >
          {renderFeedbackAlerts()}
          {activeTab === 'signup' ? renderSignUpForm() : renderSignInOrForgotForm()}
        </motion.div>
      </div>

      {/* =================================================================
          DESKTOP & TABLET SPLIT-PANE (>= 768px fullscreen-gate):
          Sliding Theme-Tinted Liquid Glass Overlay Panel (Right <-> Left)
         ================================================================= */}
      {mode === 'fullscreen-gate' && (
        <div className="hidden md:grid md:grid-cols-2 relative min-h-[504px]">
          {/* Left Form Slot: Sign In / Forgot Password */}
          <div
            aria-hidden={activeTab === 'signup'}
            className={`p-6 lg:p-7 flex flex-col justify-center transition-all duration-300 ${
              activeTab === 'signup'
                ? 'opacity-0 pointer-events-none -translate-x-4 blur-[2px]'
                : 'opacity-100 translate-x-0'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <FormaLogo size="xs" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Forma Studio
              </span>
            </div>
            <h1 className="text-lg lg:text-xl font-bold text-slate-900 dark:text-white font-display">
              {activeTab === 'forgot' ? 'Reset Password' : 'Welcome Back'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-3">
              {activeTab === 'forgot'
                ? 'Enter your email to receive reset instructions.'
                : 'Enter your credentials to access your studio.'}
            </p>
            <div className="space-y-2.5">
              {renderFeedbackAlerts()}
              {renderSignInOrForgotForm()}
            </div>
          </div>

          {/* Right Form Slot: Create Account */}
          <div
            aria-hidden={activeTab !== 'signup'}
            className={`p-6 lg:p-7 flex flex-col justify-center transition-all duration-300 ${
              activeTab !== 'signup'
                ? 'opacity-0 pointer-events-none translate-x-4 blur-[2px]'
                : 'opacity-100 translate-x-0'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <FormaLogo size="xs" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Forma Studio
              </span>
            </div>
            <h1 className="text-lg lg:text-xl font-bold text-slate-900 dark:text-white font-display">
              Create Account
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-2.5">
              Start working faster with your isolated local studio.
            </p>
            <div className="space-y-2">
              {renderFeedbackAlerts()}
              {renderSignUpForm()}
            </div>
          </div>

          {/* Signature Horizontally Sliding Theme-Tinted Liquid Glass Overlay Panel */}
          <motion.div
            initial={false}
            animate={{ x: activeTab === 'signup' ? '0%' : '100%' }}
            transition={{ type: 'spring', stiffness: 310, damping: 31, mass: 0.92 }}
            className="absolute inset-y-0 left-0 w-1/2 z-20 overflow-hidden bg-gradient-to-br from-blue-600/95 via-indigo-600/95 to-slate-900/95 dark:from-blue-700/90 dark:via-indigo-700/90 dark:to-slate-950/95 backdrop-blur-xl text-white border-x border-white/25 dark:border-blue-400/20 shadow-2xl flex flex-col items-center justify-center p-8 text-center"
          >
            <FlowingLiquidWavesSvg subtle />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-12 w-52 h-52 rounded-full bg-sky-300/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 w-52 h-52 rounded-full bg-indigo-400/20 blur-3xl"
            />

            <AnimatePresence mode="wait">
              {activeTab === 'signup' ? (
                <motion.div
                  key="overlay-welcome-back"
                  initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: 14, filter: 'blur(4px)' }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 max-w-xs space-y-4 flex flex-col items-center"
                >
                  <FormaLogo size="xl" />
                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-extrabold font-display tracking-tight">
                      Welcome Back!
                    </h2>
                    <p className="text-xs text-blue-100/90 leading-relaxed">
                      Already have an account? Sign in to pick up where you left off in Forma Studio.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTabSwitch('signin')}
                    className="px-7 py-2 rounded-full border border-white/65 bg-white/12 hover:bg-white hover:text-blue-700 hover:-translate-y-0.5 text-xs font-bold tracking-wide transition-all backdrop-blur-md shadow-lg tactile-press"
                  >
                    Sign In
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="overlay-hello-friend"
                  initial={{ opacity: 0, x: 16, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -14, filter: 'blur(4px)' }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 max-w-xs space-y-4 flex flex-col items-center"
                >
                  <FormaLogo size="xl" />
                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-extrabold font-display tracking-tight">
                      Hello, Friend!
                    </h2>
                    <p className="text-xs text-blue-100/90 leading-relaxed">
                      Enter your details and start working faster with Forma Studio.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTabSwitch('signup')}
                    className="px-7 py-2 rounded-full border border-white/65 bg-white/12 hover:bg-white hover:text-blue-700 hover:-translate-y-0.5 text-xs font-bold tracking-wide transition-all backdrop-blur-md shadow-lg tactile-press"
                  >
                    Sign Up
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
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
        {authCardBody}
      </div>
    );
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-[100dvh] relative text-slate-900 dark:text-slate-100 flex flex-col items-center justify-center px-3 py-14 sm:px-6 overflow-x-hidden">
        {/* Theme-Matched Diffused Ambient Orbs & Silky Flowing Waves Backdrop */}
        <div className="studio-backdrop">
          <div className="studio-orb w-[30rem] h-[30rem] bg-blue-400/18 dark:bg-blue-600/20 -top-24 -left-24" />
          <div
            className="studio-orb w-[26rem] h-[26rem] bg-indigo-400/18 dark:bg-indigo-600/18 bottom-0 -right-20"
            style={{ animationDelay: '-7s' }}
          />
          <FlowingLiquidWavesSvg />
        </div>

        {/* Fixed Floating 3-Way Liquid Glass Magnifying Bubble Theme Switch (Never Scrolls Away) */}
        <LiquidThemeBubbleSwitch
          variant="fixed"
          themeMode={resolvedThemeMode}
          onChangeThemeMode={(nextMode) => {
            if (onChangeThemeMode) {
              onChangeThemeMode(nextMode);
            } else {
              onToggleTheme?.();
            }
          }}
          layoutId="login-fixed-theme-bubble"
          testIdPrefix="login-theme-bubble"
        />

        {/* Phase 1 Brand Reveal Strip */}
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center gap-2.5 mb-3.5"
        >
          <FormaLogo size="md" animateEntrance />
          <div>
            <div className="text-base sm:text-lg font-extrabold tracking-tight font-display text-slate-900 dark:text-white leading-none">
              Forma Studio
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
              <span>On-Device PDF, Image &amp; Calc Studio</span>
            </div>
          </div>
        </motion.div>

        {/* Centered Compact Split-Card Auth Interface */}
        <div className="relative z-10 w-full flex justify-center">{authCardBody}</div>

        {/* Minimal Single-Line Footer (Zero Extra Bloat Below) */}
        <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-center gap-2.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
          <span>100% Local Processing</span>
          <span aria-hidden="true">·</span>
          <a
            href="./privacy.html"
            className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors"
          >
            Privacy Policy
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="./terms.html"
            className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </div>
  );
};
