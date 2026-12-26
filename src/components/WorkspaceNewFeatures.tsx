import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  X,
  Upload,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Image as ImageIcon,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Bookmark,
  Trash2,
  Tag,
  Download,
  FileUp,
  GripVertical,
  Wrench,
  Smartphone,
  ExternalLink,
  Search,
  Star,
  Clock,
  HardDrive,
  Activity,
  Copy,
  NotebookPen,
  Lock,
  RefreshCw,
} from 'lucide-react';
import type { StudioTool } from '../data/toolsCatalog';
import type { OutputFilenameRule, SavedNamedToolPreset } from '../utils/userStorage';
import type {
  SmartDropAnalysisResult,
  PreFlightAuditReport,
} from '../utils/smartWorkspaceTools';
import type { ApkReleaseResolution } from '../utils/platformRuntime';
import {
  ANDROID_APK_DOWNLOAD_URL,
  GITHUB_RELEASES_PAGE_URL,
  GITHUB_APK_WORKFLOW_URL,
} from '../utils/platformRuntime';
import { AnimatedCircularIcon } from './AnimatedMotion';

/**
 * Part 2 — Function 1: Smart Universal File Drop & Auto-Tool Detection Modal
 */
export const SmartDropDetectModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  analysis: SmartDropAnalysisResult | null;
  analyzing: boolean;
  onPickFiles: (files: File[]) => void;
  onLaunchRecommendedTool: (tool: StudioTool) => void;
}> = ({ isOpen, onClose, analysis, analyzing, onPickFiles, onLaunchRecommendedTool }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.preventDefault()}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 scroll-lock-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Smart Universal File Drop & Auto-Tool Detection"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onWheel={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-card glass-specular rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88dvh] overscroll-contain"
            data-testid="smart-drop-modal"
          >
            <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <AnimatedCircularIcon icon={Sparkles} tone="blue" size="sm" />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display truncate">
                    Smart Universal File Drop &amp; Auto-Detector
                  </h3>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    Drop any PDF, image, or document to auto-match best tools
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close smart detector"
                className="p-1.5 glass-well rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white tactile-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              <input
                ref={inputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = e.target.files ? Array.from(e.target.files) : [];
                  e.target.value = '';
                  if (files.length > 0) onPickFiles(files);
                }}
              />

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  if (e.dataTransfer.files?.length) {
                    onPickFiles(Array.from(e.dataTransfer.files));
                  }
                }}
                onClick={() => inputRef.current?.click()}
                className={`relative p-5 rounded-2xl border-2 border-dashed cursor-pointer text-center transition-all overflow-hidden upload-dropzone-reactive ${
                  dragging
                    ? 'border-blue-500 upload-dropzone-wave upload-dropzone-drag ring-2 ring-blue-500/30 scale-[1.01]'
                    : 'border-slate-300/80 dark:border-slate-700/80 hover:border-blue-500/60 glass-well'
                }`}
              >
                {dragging && <span aria-hidden="true" className="drop-confirm-ripple" />}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <span className="w-9 h-9 rounded-xl liquid-glass-pill-blue flex items-center justify-center shrink-0">
                    <Upload className="w-4 h-4 icon-upload-bounce" />
                  </span>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {analyzing
                      ? 'Inspecting file headers, page boxes & dimensions...'
                      : 'Drop any PDF, Image(s), or Document here — or click to browse'}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    100% On-Device Magic-Byte Inspection · Multi-File Supported
                  </div>
                </div>
              </div>

              {analysis && (
                <div className="space-y-4">
                  {/* Detected File Summary */}
                  <div className="p-3.5 glass-well rounded-2xl space-y-2">
                    <div className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">
                      {analysis.headline}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {analysis.files.map((df, i) => (
                        <div
                          key={`${df.name}-${i}`}
                          className="px-3 py-2 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-slate-200/70 dark:border-slate-800 flex items-center gap-2.5 text-xs"
                        >
                          {df.kind === 'pdf' ? (
                            <FileText className="w-4 h-4 text-blue-500 shrink-0" />
                          ) : (
                            <ImageIcon className="w-4 h-4 text-indigo-500 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="font-mono font-semibold text-slate-800 dark:text-slate-100 truncate">
                              {df.name}
                            </div>
                            <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                              {df.summaryLine}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top Recommended Tools */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                      1-Tap Launch With Files Pre-Loaded:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {analysis.recommendations.map((rec, recIdx) => {
                        const recWash =
                          rec.tool.studio === 'pdf'
                            ? 'bento-wash-blue'
                            : rec.tool.studio === 'image'
                            ? 'bento-wash-indigo'
                            : 'bento-wash-emerald';
                        return (
                          <button
                            key={rec.tool.id}
                            type="button"
                            onClick={() => onLaunchRecommendedTool(rec.tool)}
                            data-testid={`smart-rec-${rec.tool.id}`}
                            style={{ '--stagger-idx': Math.min(recIdx, 7) } as React.CSSProperties}
                            className={`p-3 rounded-2xl glass-card glass-card-hover bento-card-wash ${recWash} bento-stagger-enter text-left flex items-center justify-between gap-2.5 tactile-press group`}
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-blue-500/12 text-blue-600 dark:text-blue-400 font-bold">
                                  #{rec.tool.number}
                                </span>
                                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 truncate">
                                  {rec.badge}
                                </span>
                              </div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                {rec.tool.name}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                                {rec.reason}
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-blue-500 shrink-0 icon-arrow-diag" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Part 2 — Brand-New Original Function A: Pre-Flight File Privacy & Spec Auditor Modal
 */
export const PreFlightAuditorModal: React.FC<{
  report: PreFlightAuditReport | null;
  onClose: () => void;
  onJumpToRemediationTool: (toolId: string) => void;
  onExportAuditJson: (report: PreFlightAuditReport) => void;
}> = ({ report, onClose, onJumpToRemediationTool, onExportAuditJson }) => {
  return (
    <AnimatePresence>
      {report && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.preventDefault()}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 scroll-lock-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Pre-Flight Privacy and Spec Auditor"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onWheel={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl glass-card glass-specular rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86dvh] overscroll-contain"
            data-testid="preflight-auditor-modal"
          >
            <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <AnimatedCircularIcon
                  icon={report.score >= 85 ? ShieldCheck : ShieldAlert}
                  tone={report.score >= 85 ? 'emerald' : 'indigo'}
                  size="sm"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display truncate">
                    Pre-Flight Privacy &amp; Spec Audit
                  </h3>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                    {report.fileName} · Audited {report.auditedAt}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close auditor"
                className="p-1.5 glass-well rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white tactile-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
              {/* Score & Spec Grid */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 glass-well rounded-2xl">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Privacy &amp; Delivery Score
                  </div>
                  <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                    {report.score} / 100
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {report.specs.map((sp) => (
                    <div
                      key={sp.label}
                      className="px-2.5 py-1.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 text-[11px] font-mono"
                    >
                      <span className="text-slate-400">{sp.label}: </span>
                      <span className="font-bold text-slate-800 dark:text-slate-100">{sp.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Findings */}
              <div className="space-y-2">
                {report.findings.map((f) => (
                  <div
                    key={f.id}
                    className={`p-3 rounded-2xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      f.severity === 'high'
                        ? 'bg-rose-500/8 border-rose-500/30 text-rose-800 dark:text-rose-200'
                        : f.severity === 'medium'
                        ? 'bg-amber-500/8 border-amber-500/30 text-amber-800 dark:text-amber-200'
                        : 'bg-emerald-500/8 border-emerald-500/25 text-emerald-800 dark:text-emerald-200'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {f.severity === 'ok' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <div className="font-bold">{f.label}</div>
                        <div className="text-[11px] opacity-85">{f.detail}</div>
                      </div>
                    </div>
                    {f.remediationToolId && (
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToRemediationTool(f.remediationToolId!);
                          onClose();
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-[11px] font-mono font-semibold text-blue-600 dark:text-blue-400 hover:border-blue-500 flex items-center gap-1 whitespace-nowrap shrink-0 tactile-press"
                      >
                        <Wrench className="w-3 h-3" />
                        <span>{f.remediationLabel || 'Fix Tool'}</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-slate-400">
                Inspects metadata, /JS streams &amp; EXIF headers locally
              </span>
              <button
                type="button"
                onClick={() => onExportAuditJson(report)}
                data-testid="export-audit-json-button"
                className="px-3.5 py-1.5 btn-accent-emerald text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 tactile-press"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON Report</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Part 2 — Function 3 + Brand-New Functions B & C:
 * Custom Named Presets Manager, Smart Filename Rule & Portable Workspace Recipe Snapshot
 */
export const CustomPresetsAndNamingBar: React.FC<{
  activeToolId: string;
  activeToolName: string;
  namedPresets: SavedNamedToolPreset[];
  onSaveNamedPreset: (name: string) => void;
  onApplyNamedPreset: (preset: SavedNamedToolPreset) => void;
  onDeleteNamedPreset: (presetId: string) => void;
  filenameRule: OutputFilenameRule;
  onUpdateFilenameRule: (rule: OutputFilenameRule) => void;
  onExportRecipe: () => void;
  onImportRecipeFile: (file: File) => void;
}> = ({
  activeToolName,
  namedPresets,
  onSaveNamedPreset,
  onApplyNamedPreset,
  onDeleteNamedPreset,
  filenameRule,
  onUpdateFilenameRule,
  onExportRecipe,
  onImportRecipeFile,
}) => {
  const [presetNameInput, setPresetNameInput] = useState('');
  const [showRulePanel, setShowRulePanel] = useState(false);
  const recipeInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5">
      {/* Named Custom Parameter Presets */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1 whitespace-nowrap">
          <Bookmark className="w-3 h-3 text-blue-500 shrink-0" />
          <span>Saved Presets ({namedPresets.length})</span>
        </span>
        <button
          type="button"
          onClick={() => setShowRulePanel((s) => !s)}
          data-testid="toggle-filename-rule-btn"
          className={`px-2 py-0.5 rounded-lg text-[10px] font-mono flex items-center gap-1 border transition-colors whitespace-nowrap shrink-0 ${
            filenameRule.enabled
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
              : 'glass-well text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Tag className="w-2.5 h-2.5 shrink-0" />
          <span>{filenameRule.enabled ? 'Naming Rule ON' : 'Naming & Recipe'}</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <input
          type="text"
          value={presetNameInput}
          onChange={(e) => setPresetNameInput(e.target.value)}
          placeholder={`Save preset for ${activeToolName.slice(0, 14)}...`}
          data-testid="named-preset-input"
          className="flex-1 min-w-0 glass-well rounded-xl px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
        />
        <button
          type="button"
          onClick={() => {
            const clean = presetNameInput.trim() || `Preset ${namedPresets.length + 1}`;
            onSaveNamedPreset(clean);
            setPresetNameInput('');
          }}
          data-testid="save-named-preset-button"
          className="px-2.5 py-1.5 text-[11px] font-semibold btn-accent-blue text-white rounded-xl shrink-0 tactile-press"
        >
          Save
        </button>
      </div>

      {namedPresets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {namedPresets.map((p) => (
            <div
              key={p.id}
              className="inline-flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full glass-well text-[11px] font-mono text-slate-700 dark:text-slate-200"
            >
              <button
                type="button"
                onClick={() => onApplyNamedPreset(p)}
                className="hover:text-blue-600 dark:hover:text-blue-400 font-semibold truncate max-w-[130px]"
                title={`Apply preset "${p.name}"`}
              >
                {p.name}
              </button>
              <button
                type="button"
                onClick={() => onDeleteNamedPreset(p.id)}
                aria-label={`Delete preset ${p.name}`}
                className="p-0.5 text-slate-400 hover:text-rose-500 rounded-full"
              >
                <Trash2 className="w-2.5 h-2.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Smart Output Filename Engine + Workspace Recipe Snapshot */}
      <AnimatePresence>
        {showRulePanel && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-3 glass-well rounded-xl space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filenameRule.enabled}
                    onChange={(e) =>
                      onUpdateFilenameRule({ ...filenameRule, enabled: e.target.checked })
                    }
                    className="rounded border-slate-300 text-blue-600"
                  />
                  <span>Smart Output Filename Pattern</span>
                </label>
              </div>
              <input
                type="text"
                value={filenameRule.pattern}
                onChange={(e) =>
                  onUpdateFilenameRule({ ...filenameRule, pattern: e.target.value })
                }
                placeholder="{orig}_{tool}_{date}"
                className="w-full bg-white/80 dark:bg-slate-900 border border-slate-300/80 dark:border-slate-700 rounded-lg px-2.5 py-1 text-[11px] font-mono text-slate-900 dark:text-slate-100"
              />
              <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                {['{orig}_{tool}', '{date}_{orig}', '{orig}_{dims}', '{tool}_{time}'].map((pat) => (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => onUpdateFilenameRule({ enabled: true, pattern: pat })}
                    className="px-1.5 py-0.5 rounded bg-white/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600"
                  >
                    {pat}
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 flex items-center gap-2">
                <button
                  type="button"
                  onClick={onExportRecipe}
                  data-testid="export-recipe-button"
                  className="flex-1 py-1.5 px-2.5 glass-card hover:border-blue-500 rounded-lg text-[11px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1 tactile-press"
                >
                  <Download className="w-3 h-3 text-blue-500" />
                  <span>Export Recipe</span>
                </button>
                <input
                  ref={recipeInputRef}
                  type="file"
                  accept=".json,.fileworks-recipe.json,.forma-recipe.json"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (f) onImportRecipeFile(f);
                  }}
                />
                <button
                  type="button"
                  onClick={() => recipeInputRef.current?.click()}
                  data-testid="import-recipe-button"
                  className="flex-1 py-1.5 px-2.5 glass-card hover:border-emerald-500 rounded-lg text-[11px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1 tactile-press"
                >
                  <FileUp className="w-3 h-3 text-emerald-500" />
                  <span>Import Recipe</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Part 2 — Function 4: Interactive Pointer-Draggable Before/After Comparison Canvas
 */
export const InteractiveBeforeAfterCanvas: React.FC<{
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  splitPercent: number;
  onChangeSplit: (next: number) => void;
  showCurtain: boolean;
  zoomScale?: number;
}> = ({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  splitPercent,
  onChangeSplit,
  showCurtain,
  zoomScale = 1,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const rafRef = useRef<number | null>(null);
  const latestXRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = Math.max(5, Math.min(95, Math.round(((clientX - rect.left) / rect.width) * 100)));
    onChangeSplit(pct);
  };

  const scheduleUpdateFromClientX = (clientX: number) => {
    latestXRef.current = clientX;
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      updateFromClientX(latestXRef.current);
    });
  };

  return (
    <div
      ref={containerRef}
      data-swipe-ignore={showCurtain ? 'true' : undefined}
      onPointerDown={(e) => {
        if (!showCurtain) return;
        setDragging(true);
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!dragging || !showCurtain) return;
        scheduleUpdateFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={`relative max-w-full overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 shadow-lg bg-slate-900 select-none ${
        showCurtain ? 'cursor-ew-resize touch-none' : ''
      }`}
    >
      <img
        src={afterSrc}
        alt="Processed image output"
        referrerPolicy="no-referrer"
        style={zoomScale !== 1 ? { transform: `scale(${zoomScale})`, transformOrigin: 'center' } : undefined}
        className="max-h-[340px] w-auto object-contain block transition-transform pointer-events-none"
      />
      {showCurtain && (
        <>
          <div
            className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white shadow-md pointer-events-none"
            style={{ width: `${splitPercent}%` }}
          >
            <img
              src={beforeSrc}
              alt="Original before edit"
              referrerPolicy="no-referrer"
              className="max-h-[340px] w-auto max-w-none object-contain block"
            />
            <span className="absolute top-2 left-2 bg-slate-950/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-xs">
              {beforeLabel}
            </span>
          </div>

          {/* Interactive Refractive Liquid Glass Bubble Drag Handle */}
          <div
            style={{ left: `${splitPercent}%` }}
            className="absolute inset-y-0 -translate-x-1/2 flex items-center justify-center pointer-events-none"
          >
            <motion.span
              animate={{
                scale: dragging ? 1.14 : 1,
              }}
              transition={{ type: 'spring', stiffness: 460, damping: 28 }}
              className={`h-8 w-8 rounded-full flex items-center justify-center transition-transform duration-150 ${
                dragging
                  ? 'liquid-glass-pill-indigo shadow-lg'
                  : 'liquid-glass-pill-neutral shadow-md'
              }`}
            >
              <GripVertical className="w-3.5 h-3.5" />
            </motion.span>
          </div>
        </>
      )}
      <span className="absolute top-2 right-2 bg-indigo-600/90 text-white text-[10px] font-mono px-2 py-0.5 rounded-xs pointer-events-none">
        {afterLabel}
      </span>
    </div>
  );
};

function formatInspectorBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Section 1 — Android APK Download Fallback Modal
 * Shown when GitHub Releases doesn't host forma-studio.apk yet or network blocks GitHub API check.
 */
export const ApkDownloadFallbackModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  resolution: ApkReleaseResolution | null;
  checking: boolean;
  onRetryCheck: () => void;
}> = ({ isOpen, onClose, resolution, checking, onRetryCheck }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/72 scroll-lock-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Android APK Release Status"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 390, damping: 32 }}
            onWheel={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[90dvh] independent-scroll glass-card glass-specular rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-700/80"
          >
            <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <AnimatedCircularIcon icon={Smartphone} tone="emerald" size="sm" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                    Android APK (Offline Standalone App)
                  </h2>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Latest GitHub Release Asset
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close APK status dialog"
                className="p-1.5 rounded-full glass-well text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div className="p-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 dark:text-amber-100 leading-relaxed space-y-1">
                  <div className="font-semibold">
                    {resolution?.versionTag
                      ? `Release ${resolution.versionTag} asset pending`
                      : 'Android APK release asset not yet verified'}
                  </div>
                  <p className="text-[11px] text-amber-800/90 dark:text-amber-200/90">
                    {resolution?.message ||
                      'Push the latest commits to main or trigger the Android APK workflow in GitHub Actions so GitHub publishes forma-studio.apk under Releases (latest).'}
                  </p>
                </div>
              </div>

              <div className="p-2.5 rounded-xl glass-well space-y-0.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Direct Latest Asset Endpoint
                </div>
                <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400 break-all select-all">
                  {ANDROID_APK_DOWNLOAD_URL}
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={resolution?.downloadUrl || ANDROID_APK_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="apk-fallback-direct-link"
                  className="w-full py-2.5 px-4 btn-accent-blue text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 tactile-press"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Try Direct APK Download</span>
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={GITHUB_RELEASES_PAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="apk-fallback-releases-link"
                    className="py-2 px-3 glass-well hover:border-blue-500 rounded-xl text-[11px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-blue-500" />
                    <span>GitHub Releases</span>
                  </a>
                  <a
                    href={GITHUB_APK_WORKFLOW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="apk-fallback-workflow-link"
                    className="py-2 px-3 glass-well hover:border-emerald-500 rounded-xl text-[11px] font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Build APK Action</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="px-5 py-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-950/40">
              <button
                type="button"
                onClick={onRetryCheck}
                disabled={checking}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-card text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
                <span>{checking ? 'Checking...' : 'Re-check Release'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Section 4 — Upgrade 3: Smart File Inspector Card
 * Displays format, original size, dimensions/page count, and exact Before vs. After reduction %.
 */
export const SmartFileInspectorCard: React.FC<{
  fileName: string;
  fileFormat: string;
  originalBytes: number;
  processedBytes?: number | null;
  dimensionsLabel?: string | null;
  studioAccent: 'pdf' | 'image' | 'extra';
}> = ({
  fileName,
  fileFormat,
  originalBytes,
  processedBytes,
  dimensionsLabel,
  studioAccent,
}) => {
  const hasOutput = typeof processedBytes === 'number' && processedBytes > 0;
  const diffBytes = hasOutput ? originalBytes - processedBytes : 0;
  const reductionPct =
    hasOutput && originalBytes > 0 ? Math.round((diffBytes / originalBytes) * 1000) / 10 : 0;
  const ratioBarWidth =
    hasOutput && originalBytes > 0
      ? Math.max(8, Math.min(100, Math.round((processedBytes / originalBytes) * 100)))
      : 100;

  return (
    <div
      data-testid="smart-file-inspector-card"
      className="p-3 sm:p-3.5 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800/80 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
              studioAccent === 'pdf'
                ? 'bg-blue-500/12 text-blue-500'
                : studioAccent === 'image'
                ? 'bg-indigo-500/12 text-indigo-500'
                : 'bg-emerald-500/12 text-emerald-500'
            }`}
          >
            <HardDrive className="w-3.5 h-3.5" />
          </span>
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
              Smart File Inspector
            </div>
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[200px] sm:max-w-[300px]">
              {fileName}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            {fileFormat}
          </span>
          {dimensionsLabel && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/70">
              {dimensionsLabel}
            </span>
          )}
          {hasOutput && (
            <motion.span
              key={`savings-${fileName}-${processedBytes}`}
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 26 }}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold whitespace-nowrap ${
                reductionPct > 0
                  ? 'liquid-glass-pill-emerald'
                  : reductionPct < 0
                  ? 'liquid-glass-pill-amber'
                  : 'liquid-glass-pill-neutral'
              }`}
            >
              {reductionPct > 0
                ? `-${reductionPct}% Saved`
                : reductionPct < 0
                ? `+${Math.abs(reductionPct)}% Output`
                : 'Equal Size'}
            </motion.span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 text-center">
        <div className="px-2 py-1 rounded-xl glass-well">
          <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Input
          </div>
          <div className="text-[11px] font-bold font-mono text-slate-900 dark:text-white tabular-nums truncate">
            {originalBytes > 0 ? formatInspectorBytes(originalBytes) : 'Inline'}
          </div>
        </div>
        <div className="px-2 py-1 rounded-xl glass-well">
          <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Output
          </div>
          <div className="text-[11px] font-bold font-mono text-emerald-600 dark:text-emerald-400 tabular-nums truncate">
            {hasOutput ? formatInspectorBytes(processedBytes) : 'Ready'}
          </div>
        </div>
        <div className="px-2 py-1 rounded-xl glass-well">
          <div className="text-[9px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Delta
          </div>
          <div className="text-[11px] font-bold font-mono text-slate-800 dark:text-slate-100 tabular-nums truncate">
            {hasOutput && originalBytes > 0
              ? diffBytes >= 0
                ? `-${formatInspectorBytes(diffBytes)}`
                : `+${formatInspectorBytes(Math.abs(diffBytes))}`
              : dimensionsLabel || 'Pending'}
          </div>
        </div>
      </div>

      {hasOutput && originalBytes > 0 && (
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: `${ratioBarWidth}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className={`h-full rounded-full ${
                reductionPct >= 0
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                  : 'bg-gradient-to-r from-blue-500 to-indigo-500'
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export type CatalogFilterTab = 'all' | 'pdf' | 'image' | 'extra' | 'favorites' | 'recent';

/**
 * Section 2 (Upgrade 3) + Section 3 (Upgrade 2):
 * Redesigned Category Filter Bar with gliding pill & Staggered Cascading Tool Cards
 */
const CatalogToolCard = React.memo<{
  tool: StudioTool;
  index: number;
  isPinned: boolean;
  isCurrent: boolean;
  onSelectTool: (tool: StudioTool) => void;
  onTogglePinTool: (toolId: string, e?: React.MouseEvent) => void;
}>(({ tool, index, isPinned, isCurrent, onSelectTool, onTogglePinTool }) => {
  const tone: 'blue' | 'indigo' | 'emerald' =
    tool.studio === 'pdf' ? 'blue' : tool.studio === 'image' ? 'indigo' : 'emerald';
  const washClass =
    tool.studio === 'pdf'
      ? 'bento-wash-blue'
      : tool.studio === 'image'
      ? 'bento-wash-indigo'
      : 'bento-wash-emerald';
  const IconComp =
    tool.studio === 'pdf' ? FileText : tool.studio === 'image' ? ImageIcon : Sparkles;

  return (
    <div
      onClick={() => onSelectTool(tool)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectTool(tool);
        }
      }}
      data-testid={`catalog-card-${tool.id}`}
      style={{ '--stagger-idx': Math.min(index, 7) } as React.CSSProperties}
      className={`catalog-card-item tactile-press p-3 sm:p-3.5 rounded-2xl glass-card glass-card-hover bento-card-wash ${washClass} bento-stagger-enter text-left cursor-pointer group flex flex-col justify-between gap-2.5 ${
        isCurrent ? 'ring-2 ring-blue-500/80 border-blue-500/60' : ''
      }`}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <AnimatedCircularIcon icon={IconComp} tone={tone} size="sm" />
            <div className="flex flex-col min-w-0">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase w-fit ${
                  tool.studio === 'pdf'
                    ? 'bg-blue-500/12 text-blue-600 dark:text-blue-400'
                    : tool.studio === 'image'
                    ? 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400'
                    : 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {tool.studio === 'extra' ? 'DATA' : tool.studio.toUpperCase()} #
                {String(tool.number).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[140px]">
                {tool.categoryName}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePinTool(tool.id, e);
            }}
            aria-label={isPinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
            className={`p-1.5 rounded-full transition-colors duration-150 active:scale-90 shrink-0 ${
              isPinned ? 'liquid-glass-pill-amber' : 'glass-well hover:border-amber-400'
            }`}
          >
            <Star
              className={`w-3.5 h-3.5 icon-spring ${
                isPinned ? 'fill-amber-400 text-amber-500' : 'text-slate-400 hover:text-amber-400'
              }`}
            />
          </button>
        </div>

        <div>
          <h3 className="text-[13px] font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 font-display">
            {tool.name}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-snug">
            {tool.shortDesc}
          </p>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
        <span className="uppercase">{tool.outputExt || 'AUTO'}</span>
        <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold">
          <span>Open Tool</span>
          <ArrowUpRight className="w-3.5 h-3.5 icon-arrow-diag" />
        </span>
      </div>
    </div>
  );
});

export const UnifiedToolCatalogGrid: React.FC<{
  tools: StudioTool[];
  activeToolId: string;
  pinnedToolIds: string[];
  recentToolIds: string[];
  onSelectTool: (tool: StudioTool) => void;
  onTogglePinTool: (toolId: string, e?: React.MouseEvent) => void;
}> = ({
  tools,
  activeToolId,
  pinnedToolIds,
  recentToolIds,
  onSelectTool,
  onTogglePinTool,
}) => {
  const [filterTab, setFilterTab] = useState<CatalogFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const pinnedSet = React.useMemo(() => new Set(pinnedToolIds), [pinnedToolIds]);
  const recentSet = React.useMemo(() => new Set(recentToolIds), [recentToolIds]);

  const tabs = React.useMemo<{ id: CatalogFilterTab; label: string; count: number }[]>(() => {
    let pdfCount = 0;
    let imageCount = 0;
    let extraCount = 0;
    for (const t of tools) {
      if (t.studio === 'pdf') pdfCount += 1;
      else if (t.studio === 'image') imageCount += 1;
      else if (t.studio === 'extra') extraCount += 1;
    }
    return [
      { id: 'all', label: 'All', count: tools.length },
      { id: 'pdf', label: 'PDF', count: pdfCount },
      { id: 'image', label: 'Image', count: imageCount },
      { id: 'extra', label: 'Data / Art', count: extraCount },
      { id: 'favorites', label: 'Favorites', count: pinnedToolIds.length },
      { id: 'recent', label: 'Recent', count: recentToolIds.length },
    ];
  }, [tools, pinnedToolIds.length, recentToolIds.length]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTools = React.useMemo(() => {
    return tools.filter((tool) => {
      if (filterTab === 'pdf' && tool.studio !== 'pdf') return false;
      if (filterTab === 'image' && tool.studio !== 'image') return false;
      if (filterTab === 'extra' && tool.studio !== 'extra') return false;
      if (filterTab === 'favorites' && !pinnedSet.has(tool.id)) return false;
      if (filterTab === 'recent' && !recentSet.has(tool.id)) return false;
      if (!normalizedQuery) return true;
      return (
        tool.name.toLowerCase().includes(normalizedQuery) ||
        tool.shortDesc.toLowerCase().includes(normalizedQuery) ||
        tool.categoryName.toLowerCase().includes(normalizedQuery) ||
        String(tool.number).includes(normalizedQuery)
      );
    });
  }, [tools, filterTab, pinnedSet, recentSet, normalizedQuery]);

  return (
    <div className="space-y-4" data-testid="unified-tool-catalog">
      {/* Top Category Pill Bar + Instant Search */}
      <div className="p-3 sm:p-4 glass-card rounded-2xl space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1.5 glass-well rounded-xl overflow-x-auto no-scrollbar relative">
            {tabs.map((tab) => {
              const isActive = filterTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterTab(tab.id)}
                  data-testid={`catalog-filter-${tab.id}`}
                  className={`relative isolate px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors z-10 ${
                    isActive
                      ? 'font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="unified-catalog-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 liquid-glass-pill-blue rounded-lg -z-10 pointer-events-none"
                    />
                  )}
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? 'bg-blue-600/15 dark:bg-white/20 text-current'
                        : 'bg-slate-200/80 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter tools by name or format..."
              data-testid="catalog-search-input"
              className="w-full pl-9 pr-8 py-2 text-xs rounded-xl glass-well text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear catalog filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightweight Memoized Tool Cards Grid */}
      {filteredTools.length === 0 ? (
        <div className="p-8 glass-card rounded-2xl text-center space-y-2">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            No tools match this filter
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search or switching back to All tools.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredTools.map((tool, idx) => (
            <CatalogToolCard
              key={tool.id}
              tool={tool}
              index={idx}
              isPinned={pinnedSet.has(tool.id)}
              isCurrent={activeToolId === tool.id}
              onSelectTool={onSelectTool}
              onTogglePinTool={onTogglePinTool}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Section 5 — Self-Initiated Functional + Visual Upgrade:
 * Live Client-Side Image Luminance Histogram Comparator (Before vs After tonal shift analysis)
 */
export const LiveImageHistogramDiffCard: React.FC<{
  beforeSrc?: string | null;
  afterSrc: string;
}> = ({ beforeSrc, afterSrc }) => {
  const [beforeBins, setBeforeBins] = useState<number[] | null>(null);
  const [afterBins, setAfterBins] = useState<number[] | null>(null);
  const [lumaDeltaPct, setLumaDeltaPct] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const sampleHistogram = (src: string): Promise<{ bins: number[]; mean: number } | null> =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const canvas = document.createElement('canvas');
            const w = 64;
            const h = 64;
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              resolve(null);
              return;
            }
            ctx.drawImage(img, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h).data;
            const bins = new Array(16).fill(0);
            let sum = 0;
            const pxCount = w * h;
            for (let i = 0; i < data.length; i += 4) {
              const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
              sum += lum;
              const idx = Math.min(15, Math.max(0, Math.floor((lum / 256) * 16)));
              bins[idx] += 1;
            }
            const maxBin = Math.max(1, ...bins);
            resolve({
              bins: bins.map((v) => Math.round((v / maxBin) * 100)),
              mean: sum / Math.max(1, pxCount),
            });
          } catch {
            resolve(null);
          }
        };
        img.onerror = () => resolve(null);
        img.src = src;
      });

    (async () => {
      const [afterRes, beforeRes] = await Promise.all([
        sampleHistogram(afterSrc),
        beforeSrc ? sampleHistogram(beforeSrc) : Promise.resolve(null),
      ]);
      if (cancelled || !afterRes) return;
      setAfterBins(afterRes.bins);
      setBeforeBins(beforeRes ? beforeRes.bins : null);
      if (beforeRes && beforeRes.mean > 0) {
        const delta = ((afterRes.mean - beforeRes.mean) / 255) * 100;
        setLumaDeltaPct(Math.round(delta * 10) / 10);
      } else {
        setLumaDeltaPct(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [beforeSrc, afterSrc]);

  if (!afterBins) return null;

  return (
    <div
      data-testid="live-histogram-diff-card"
      className="p-3 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800/80 space-y-2"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Luminance Histogram Curve
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full glass-well text-slate-600 dark:text-slate-300">
          {lumaDeltaPct !== null
            ? `Luma Δ ${lumaDeltaPct >= 0 ? `+${lumaDeltaPct}` : lumaDeltaPct}%`
            : '16-Bin Tonal Distribution'}
        </span>
      </div>

      <div className="h-14 flex items-end gap-1 px-1 pt-2 pb-1 rounded-xl glass-well">
        {afterBins.map((val, idx) => {
          const prevVal = beforeBins ? beforeBins[idx] : 0;
          return (
            <div key={idx} className="flex-1 h-full flex items-end justify-center relative">
              {beforeBins && (
                <div
                  style={{ height: `${Math.max(4, prevVal)}%` }}
                  className="w-full rounded-t-xs bg-slate-400/35 dark:bg-slate-500/35 absolute bottom-0"
                  title={`Before bin ${idx + 1}: ${prevVal}%`}
                />
              )}
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${Math.max(6, val)}%` }}
                transition={{ duration: 0.32, delay: idx * 0.018, ease: 'easeOut' }}
                className="w-3/4 rounded-t-xs bg-gradient-to-t from-indigo-600 to-blue-400 relative z-10"
                title={`After bin ${idx + 1}: ${val}%`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Section 5 — Self-Initiated Functional Upgrade:
 * Persistent Studio Scratchpad Drawer (Guest-gated Copy & .txt Export)
 */
export const StudioScratchpadDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  value: string;
  onChange: (next: string) => void;
  isGuest: boolean;
  onRequireAuth: (actionLabel: string) => boolean;
}> = ({ isOpen, onClose, value, onChange, isGuest, onRequireAuth }) => {
  const [copiedNotice, setCopiedNotice] = useState(false);

  const insertSnippet = (snippet: string) => {
    const prefix = value.trim().length > 0 ? `${value.trimEnd()}\n` : '';
    onChange(`${prefix}${snippet}`);
  };

  const handleCopyNotes = async () => {
    if (!onRequireAuth('copy Studio Scratchpad notes')) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 1800);
    } catch {
      // Clipboard fallback skipped
    }
  };

  const handleExportTxt = () => {
    if (!onRequireAuth('export Studio Scratchpad notes (.txt)')) return;
    const blob = new Blob([value || ''], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fileworks-scratchpad-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/72 scroll-lock-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Studio Scratchpad"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 390, damping: 32 }}
            onWheel={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90dvh] flex flex-col glass-card glass-specular rounded-2xl overflow-hidden overscroll-contain shadow-2xl border border-slate-200/80 dark:border-slate-700/80"
          >
            <div className="px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <AnimatedCircularIcon icon={NotebookPen} tone="blue" size="sm" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                    Studio Scratchpad
                  </h2>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {isGuest ? 'Guest preview notes' : 'Synced per signed-in user'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close scratchpad"
                className="p-1.5 rounded-full glass-well text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase text-slate-500 mr-1">
                  Quick Snippets:
                </span>
                {[
                  'PDF Split: 1-3, 5',
                  'WebP 82% · Max 1920px',
                  'A4 Print: 2480×3508px',
                ].map((snip) => (
                  <button
                    key={snip}
                    type="button"
                    onClick={() => insertSnippet(snip)}
                    className="px-2 py-0.5 rounded-full glass-well text-[10px] font-mono text-slate-600 dark:text-slate-300 hover:border-blue-500 transition-colors"
                  >
                    + {snip}
                  </button>
                ))}
              </div>

              <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={6}
                data-testid="scratchpad-textarea"
                placeholder="Write page split ranges, aspect targets, color hex values, or batch instructions..."
                className="w-full p-3 rounded-xl glass-well text-xs font-mono text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-y"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>
                  {value.length} chars · {value ? value.split(/\r?\n/).length : 0} lines
                </span>
                {value && (
                  <button
                    type="button"
                    onClick={() => onChange('')}
                    className="inline-flex items-center gap-1 text-rose-500 hover:text-rose-600"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear Notes</span>
                  </button>
                )}
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-end gap-2 bg-slate-50/70 dark:bg-slate-950/40">
              <button
                type="button"
                onClick={handleCopyNotes}
                data-testid="scratchpad-copy-button"
                className="px-3.5 py-2 rounded-xl glass-well hover:border-blue-500 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5"
              >
                {isGuest ? <Lock className="w-3.5 h-3.5 text-amber-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedNotice ? 'Copied!' : isGuest ? 'Login to Copy' : 'Copy Notes'}</span>
              </button>
              <button
                type="button"
                onClick={handleExportTxt}
                data-testid="scratchpad-export-button"
                className="px-3.5 py-2 rounded-xl btn-accent-blue text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                {isGuest ? <Lock className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                <span>{isGuest ? 'Login to Export' : 'Export .TXT'}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

