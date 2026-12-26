import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  ArrowRight,
  FileText,
  Image as ImageIcon,
  Calculator,
  Star,
  Clock,
  Sun,
  Moon,
  Monitor,
  Sliders,
  Sparkles,
  LayoutGrid,
  PanelLeft,
  Smartphone,
  NotebookPen,
  CornerDownLeft,
} from 'lucide-react';
import {
  StudioTool,
  searchStudioTools,
  PDF_TOOLS,
  IMAGE_TOOLS,
  EXTRA_TOOLS,
} from '../data/toolsCatalog';

export interface CommandPaletteAction {
  id: string;
  label: string;
  subtitle: string;
  shortcut?: string;
  icon:
    | 'theme-light'
    | 'theme-dark'
    | 'theme-system'
    | 'settings'
    | 'catalog'
    | 'workbench'
    | 'smart-drop'
    | 'sidebar'
    | 'scratchpad'
    | 'apk';
  onRun: () => void;
}

interface CommandSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTool: (tool: StudioTool) => void;
  pinnedToolIds?: string[];
  recentToolIds?: string[];
  onTogglePinTool?: (toolId: string, e?: React.MouseEvent) => void;
  quickActions?: CommandPaletteAction[];
}

const ALL_STUDIO_TOOLS = [...PDF_TOOLS, ...IMAGE_TOOLS, ...EXTRA_TOOLS];

function renderCommandActionIcon(icon: CommandPaletteAction['icon']) {
  switch (icon) {
    case 'theme-light':
      return <Sun className="w-4 h-4 text-amber-500 icon-spring" />;
    case 'theme-dark':
      return <Moon className="w-4 h-4 text-blue-400 icon-spring" />;
    case 'theme-system':
      return <Monitor className="w-4 h-4 text-indigo-400 icon-spring" />;
    case 'settings':
      return <Sliders className="w-4 h-4 text-blue-500 icon-spring" />;
    case 'catalog':
      return <LayoutGrid className="w-4 h-4 text-indigo-500 icon-spring" />;
    case 'smart-drop':
      return <Sparkles className="w-4 h-4 text-emerald-500 icon-spring" />;
    case 'sidebar':
      return <PanelLeft className="w-4 h-4 text-slate-500 dark:text-slate-300 icon-spring" />;
    case 'scratchpad':
      return <NotebookPen className="w-4 h-4 text-blue-500 icon-spring" />;
    case 'apk':
      return <Smartphone className="w-4 h-4 text-emerald-500 icon-spring" />;
    default:
      return <FileText className="w-4 h-4 text-blue-500 icon-spring" />;
  }
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectTool,
  pinnedToolIds = [],
  recentToolIds = [],
  onTogglePinTool,
  quickActions = [],
}) => {
  const [query, setQuery] = useState('');
  const [studioFilter, setStudioFilter] = useState<'all' | 'pdf' | 'image' | 'extra'>('all');
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setHighlightedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredActions = quickActions.filter((action) => {
    if (!normalizedQuery) return true;
    return (
      action.label.toLowerCase().includes(normalizedQuery) ||
      action.subtitle.toLowerCase().includes(normalizedQuery)
    );
  });

  const results = searchStudioTools(
    query,
    studioFilter === 'all' ? undefined : studioFilter
  );

  const visibleActions = normalizedQuery ? filteredActions : filteredActions.slice(0, 6);
  const totalNavigable = visibleActions.length + results.length;
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query, studioFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const container = resultsContainerRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(`[data-nav-idx="${highlightedIdx}"]`);
    target?.scrollIntoView({ block: 'nearest' });
  }, [highlightedIdx, isOpen]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (totalNavigable === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % totalNavigable);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + totalNavigable) % totalNavigable);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIdx < visibleActions.length) {
        visibleActions[highlightedIdx].onRun();
        onClose();
      } else {
        const toolIdx = highlightedIdx - visibleActions.length;
        const selected = results[toolIdx];
        if (selected) {
          onSelectTool(selected);
          onClose();
        }
      }
    }
  };

  const pinnedTools = pinnedToolIds
    .map((id) => ALL_STUDIO_TOOLS.find((t) => t.id === id))
    .filter((t): t is StudioTool => Boolean(t));

  const recentTools = recentToolIds
    .map((id) => ALL_STUDIO_TOOLS.find((t) => t.id === id))
    .filter((t): t is StudioTool => Boolean(t));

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
          className="fixed inset-0 z-50 flex items-start justify-center pt-10 sm:pt-16 px-3 sm:px-4 bg-slate-950/72 scroll-lock-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Global Studio Command Palette"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onWheel={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-card rounded-2xl overflow-hidden shadow-2xl overscroll-contain"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200/80 dark:border-slate-800 transition-colors focus-within:bg-blue-500/[0.04]">
              <span className="w-8 h-8 rounded-full liquid-glass-pill-blue flex items-center justify-center shrink-0 transition-transform">
                <Search className="w-4 h-4 icon-spring" />
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={`Type a command or search all ${ALL_STUDIO_TOOLS.length} tools...`}
                aria-label="Command Palette Input"
                data-testid="command-palette-input"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-xl glass-well transition-colors group shrink-0"
              >
                <X className="w-4 h-4 icon-spring" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-slate-50/70 dark:bg-slate-950/50 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-1 p-1 glass-well rounded-xl overflow-x-auto max-w-full no-scrollbar relative">
                {(['all', 'pdf', 'image', 'extra'] as const).map((tab) => {
                  const active = studioFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setStudioFilter(tab)}
                      className={`relative isolate px-3 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 z-10 ${
                        active
                          ? 'font-bold'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="search-filter-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          className="absolute inset-0 liquid-glass-pill-blue rounded-lg -z-10 pointer-events-none"
                        />
                      )}
                      <span>
                        {tab === 'all'
                          ? `All ${ALL_STUDIO_TOOLS.length} Tools`
                          : tab === 'pdf'
                          ? `PDF (${PDF_TOOLS.length})`
                          : tab === 'image'
                          ? `Image (${IMAGE_TOOLS.length})`
                          : `Calc & Convert (${EXTRA_TOOLS.length})`}
                      </span>
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {visibleActions.length} commands · {results.length} tools
              </span>
            </div>

            {/* Quick-Access Pinned & Recent Tools Strip (When query is empty) */}
            {!query.trim() && (pinnedTools.length > 0 || recentTools.length > 0) && (
              <div className="px-4 py-2 bg-slate-50/70 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 space-y-1.5">
                {pinnedTools.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1 mr-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>Pinned:</span>
                    </span>
                    {pinnedTools.slice(0, 6).map((t) => (
                      <button
                        key={`pin-chip-${t.id}`}
                        type="button"
                        onClick={() => {
                          onSelectTool(t);
                          onClose();
                        }}
                        className="px-2.5 py-0.5 text-[11px] font-medium liquid-glass-pill-amber rounded-full tactile-press"
                      >
                        #{String(t.number).padStart(2, '0')} {t.name}
                      </button>
                    ))}
                  </div>
                )}

                {recentTools.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-1">
                      <Clock className="w-3 h-3 text-blue-500" />
                      <span>Recent:</span>
                    </span>
                    {recentTools.slice(0, 5).map((t) => (
                      <button
                        key={`recent-chip-${t.id}`}
                        type="button"
                        onClick={() => {
                          onSelectTool(t);
                          onClose();
                        }}
                        className="px-2.5 py-0.5 text-[11px] font-medium glass-well text-slate-700 dark:text-slate-200 rounded-full hover:border-blue-500 transition-colors tactile-press"
                      >
                        #{String(t.number).padStart(2, '0')} {t.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div
              ref={resultsContainerRef}
              className="max-h-[58vh] sm:max-h-96 overflow-y-auto divide-y divide-slate-200/60 dark:divide-slate-800/70"
            >
              {visibleActions.length > 0 && (
                <div className="px-4 py-2 bg-slate-50/60 dark:bg-slate-900/50 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold px-1">
                    Quick Workspace Commands
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {visibleActions.map((action, idx) => {
                      const isHighlighted = highlightedIdx === idx;
                      return (
                        <button
                          key={action.id}
                          type="button"
                          data-nav-idx={idx}
                          onMouseEnter={() => setHighlightedIdx(idx)}
                          onClick={() => {
                            action.onRun();
                            onClose();
                          }}
                          data-testid={`command-action-${action.id}`}
                          className={`relative isolate flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors z-10 ${
                            isHighlighted
                              ? ''
                              : 'glass-well border-transparent'
                          }`}
                        >
                          {isHighlighted && (
                            <motion.span
                              layoutId="command-palette-active-pill"
                              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                              className="absolute inset-0 liquid-glass-pill-blue rounded-xl -z-10 pointer-events-none"
                            />
                          )}
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 h-7 rounded-full glass-card flex items-center justify-center shrink-0">
                              {renderCommandActionIcon(action.icon)}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                                {action.label}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {action.subtitle}
                              </div>
                            </div>
                          </div>
                          {action.shortcut && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                              {action.shortcut}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {results.map((tool, index) => {
                const isPinned = pinnedToolIds.includes(tool.id);
                const navIndex = visibleActions.length + index;
                const isHighlighted = highlightedIdx === navIndex;
                return (
                  <div
                    key={tool.id}
                    data-nav-idx={navIndex}
                    onMouseEnter={() => setHighlightedIdx(navIndex)}
                    onClick={() => {
                      onSelectTool(tool);
                      onClose();
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectTool(tool);
                        onClose();
                      }
                    }}
                    className="relative isolate w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors group cursor-pointer z-10"
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="command-palette-active-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-x-2 inset-y-0.5 liquid-glass-pill-blue rounded-xl -z-10 pointer-events-none"
                      />
                    )}
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 circular-hover-pop ${
                          tool.studio === 'pdf'
                            ? 'bg-blue-500/12 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/20'
                            : tool.studio === 'image'
                            ? 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20'
                            : 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20'
                        }`}
                      >
                        {tool.studio === 'pdf' ? (
                          <FileText className="w-4 h-4 icon-spring" />
                        ) : tool.studio === 'image' ? (
                          <ImageIcon className="w-4 h-4 icon-spring" />
                        ) : (
                          <Calculator className="w-4 h-4 icon-spring" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-0.5 truncate">
                          <span className="font-mono tabular-nums font-semibold">
                            {tool.studio === 'extra' ? 'CALC' : tool.studio.toUpperCase()} #
                            {String(tool.number).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{tool.categoryName}</span>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                          {tool.name}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {tool.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {onTogglePinTool && (
                        <motion.button
                          whileTap={{ scale: 0.84 }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onTogglePinTool(tool.id, e);
                          }}
                          aria-label={isPinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
                          className={`p-1.5 rounded-full transition-colors ${
                            isPinned
                              ? 'liquid-glass-pill-amber liquid-bubble-pop'
                              : 'hover:bg-slate-200/70 dark:hover:bg-slate-700'
                          }`}
                        >
                          <Star
                            className={`w-4 h-4 icon-spring ${
                              isPinned
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
                            }`}
                          />
                        </motion.button>
                      )}
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 shrink-0 icon-slide-x" />
                    </div>
                  </div>
                );
              })}
              {results.length === 0 && visibleActions.length === 0 && (
                <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                  No commands or tools matched &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>

            <div className="px-4 py-2 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <span>↑↓ Navigate</span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="w-3 h-3" /> Select
                </span>
              </span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
