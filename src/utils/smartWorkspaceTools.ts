import { PDFDocument } from 'pdf-lib';
import type { StudioTool } from '../data/toolsCatalog';
import { PDF_TOOLS, IMAGE_TOOLS } from '../data/toolsCatalog';
import type {
  OutputFilenameRule,
  SavedNamedToolPreset,
  SavedPipelinePreset,
} from './userStorage';

export interface SmartDetectedFileInfo {
  name: string;
  sizeBytes: number;
  kind: 'pdf' | 'image' | 'data';
  pageCount?: number;
  dimensions?: string;
  summaryLine: string;
}

export interface SmartToolRecommendation {
  tool: StudioTool;
  reason: string;
  badge: string;
}

export interface SmartDropAnalysisResult {
  primaryKind: 'pdf' | 'image' | 'data' | 'mixed';
  headline: string;
  files: SmartDetectedFileInfo[];
  recommendations: SmartToolRecommendation[];
}

export async function analyzeDroppedFilesForRecommendations(
  files: File[]
): Promise<SmartDropAnalysisResult> {
  const details: SmartDetectedFileInfo[] = [];

  for (const f of files.slice(0, 12)) {
    const lower = f.name.toLowerCase();
    const isPdfExt = lower.endsWith('.pdf') || f.type === 'application/pdf';
    const isImgExt =
      f.type.startsWith('image/') ||
      /\.(png|jpe?g|webp|gif|bmp|svg|tiff?|avif|ico)$/i.test(lower);

    if (isPdfExt) {
      let pages = 1;
      try {
        const buf = new Uint8Array(await f.arrayBuffer());
        const header = new TextDecoder('latin1').decode(buf.slice(0, 8));
        if (header.startsWith('%PDF-')) {
          const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
          pages = Math.max(1, doc.getPageCount());
        }
      } catch {
        pages = 1;
      }
      details.push({
        name: f.name,
        sizeBytes: f.size,
        kind: 'pdf',
        pageCount: pages,
        summaryLine: `PDF Document · ${pages} page${pages === 1 ? '' : 's'} · ${(f.size / 1024).toFixed(1)} KB`,
      });
    } else if (isImgExt) {
      let dims = 'Raster Image';
      try {
        const url = URL.createObjectURL(f);
        dims = await new Promise<string>((resolve) => {
          const img = new Image();
          img.onload = () => {
            const label = `${img.naturalWidth}×${img.naturalHeight} px`;
            URL.revokeObjectURL(url);
            resolve(label);
          };
          img.onerror = () => {
            URL.revokeObjectURL(url);
            resolve('Image File');
          };
          img.src = url;
        });
      } catch {
        dims = 'Image File';
      }
      details.push({
        name: f.name,
        sizeBytes: f.size,
        kind: 'image',
        dimensions: dims,
        summaryLine: `${dims} · ${(f.size / 1024).toFixed(1)} KB`,
      });
    } else {
      details.push({
        name: f.name,
        sizeBytes: f.size,
        kind: 'data',
        summaryLine: `Document / Text · ${(f.size / 1024).toFixed(1)} KB`,
      });
    }
  }

  const pdfCount = details.filter((d) => d.kind === 'pdf').length;
  const imgCount = details.filter((d) => d.kind === 'image').length;
  const primaryKind: SmartDropAnalysisResult['primaryKind'] =
    pdfCount > 0 && imgCount > 0
      ? 'mixed'
      : pdfCount > 0
      ? 'pdf'
      : imgCount > 0
      ? 'image'
      : 'data';

  const findPdf = (id: string) => PDF_TOOLS.find((t) => t.id === id);
  const findImg = (id: string) => IMAGE_TOOLS.find((t) => t.id === id);

  const recs: SmartToolRecommendation[] = [];
  const pushIfFound = (tool: StudioTool | undefined, badge: string, reason: string) => {
    if (tool && !recs.some((r) => r.tool.id === tool.id)) {
      recs.push({ tool, badge, reason });
    }
  };

  if (primaryKind === 'pdf') {
    if (pdfCount > 1) {
      pushIfFound(findPdf('pdf-1-merge'), 'Best Multi-PDF Match', `Combine all ${pdfCount} uploaded PDFs in order.`);
      pushIfFound(findPdf('pdf-10-compress'), 'Batch Size Reduce', 'Shrink combined file size directly on-device.');
      pushIfFound(findPdf('pdf-35-bates'), 'Legal Indexing', 'Apply consecutive Bates numbering across PDFs.');
      pushIfFound(findPdf('pdf-17-pdf-to-pdfa'), 'Archival Standard', 'Convert documents to archival ISO PDF/A.');
    } else {
      const pages = details[0]?.pageCount || 1;
      pushIfFound(findPdf('pdf-10-compress'), 'Optimize Size', 'Reduce document weight cleanly in browser.');
      if (pages > 1) {
        pushIfFound(findPdf('pdf-2-split'), `${pages} Pages Detected`, 'Extract page ranges or burst pages into individual files.');
      }
      pushIfFound(findPdf('pdf-20-pdf-to-png'), 'Raster Export', 'Render crisp PNG page snapshots in-browser.');
      pushIfFound(findPdf('pdf-34-watermark'), 'Stamp & Protect', 'Add diagonal custom watermark across pages.');
      pushIfFound(findPdf('pdf-26-sanitize'), 'Privacy Clean', 'Strip author metadata, annotations, and hidden scripts.');
      pushIfFound(findPdf('pdf-29-sign'), 'Sign Document', 'Apply digital signature stamp onto PDF pages.');
    }
  } else if (primaryKind === 'image') {
    if (imgCount > 1) {
      pushIfFound(findImg('img-15-collage'), `${imgCount} Images Match`, 'Arrange dropped images into a balanced grid collage.');
      pushIfFound(findImg('img-18-images-to-pdf'), 'Multi-Page PDF', 'Compile all dropped images into a crisp PDF document.');
      pushIfFound(findImg('img-42-compare-slider'), 'Side-by-Side Diff', 'Compare two uploaded images with draggable split curtain.');
      pushIfFound(findImg('img-4-compress'), 'Batch Optimize', 'Compress images for web delivery locally.');
    } else {
      pushIfFound(findImg('img-1-resize'), 'Dimensions', `Resize or resample (${details[0]?.dimensions || 'Image'}).`);
      pushIfFound(findImg('img-4-compress'), 'Web Optimize', 'Reduce byte footprint with quality preview.');
      pushIfFound(findImg('img-48-color-correction'), '312 LUT Presets', 'Apply studio color grading filters with instant compare.');
      pushIfFound(findImg('img-17-convert-format'), 'Convert Format', 'Export seamlessly to WebP, PNG, JPEG, or AVIF.');
      pushIfFound(findImg('img-39-eyedropper'), 'Color Swatches', 'Sample dominant palette HEX/RGB swatches interactively.');
      pushIfFound(findImg('img-38-exif-viewer'), 'EXIF Audit', 'Inspect embedded camera & chunk metadata.');
    }
  } else if (primaryKind === 'mixed') {
    pushIfFound(findPdf('pdf-18-images-to-pdf') || findImg('img-18-images-to-pdf'), 'Unified Bundle', 'Compile images into PDF workflow cleanly.');
    pushIfFound(findPdf('pdf-1-merge'), 'Document Studio', 'Open PDF Workbench with detected files.');
    pushIfFound(findImg('img-1-resize'), 'Image Studio', 'Open Image Studio workbench.');
  } else {
    pushIfFound(findPdf('pdf-25-text-to-pdf') || findPdf('pdf-24-html-to-pdf'), 'Document Convert', 'Turn text/code files into clean formatted PDF.');
    pushIfFound(findPdf('pdf-21-to-markdown'), 'Markdown Tool', 'Work with structured Markdown documents.');
  }

  const headline =
    primaryKind === 'pdf'
      ? `Detected ${pdfCount} PDF file${pdfCount === 1 ? '' : 's'} — Ready for instant tool launch`
      : primaryKind === 'image'
      ? `Detected ${imgCount} Image file${imgCount === 1 ? '' : 's'} — Recommended Image Studio engines`
      : primaryKind === 'mixed'
      ? `Detected mixed PDF (${pdfCount}) & Image (${imgCount}) drop`
      : `Detected ${details.length} file${details.length === 1 ? '' : 's'}`;

  return {
    primaryKind,
    headline,
    files: details,
    recommendations: recs.slice(0, 6),
  };
}

export interface PreFlightFinding {
  id: string;
  label: string;
  detail: string;
  severity: 'ok' | 'medium' | 'high';
  remediationToolId?: string;
  remediationLabel?: string;
}

export interface PreFlightAuditReport {
  fileName: string;
  kind: 'pdf' | 'image';
  sizeBytes: number;
  auditedAt: string;
  score: number; // 0..100 readiness/privacy score
  specs: { label: string; value: string }[];
  findings: PreFlightFinding[];
}

export async function runPreFlightAudit(
  fileName: string,
  bytes: Uint8Array,
  kind: 'pdf' | 'image',
  dimensions?: string
): Promise<PreFlightAuditReport> {
  const findings: PreFlightFinding[] = [];
  const specs: { label: string; value: string }[] = [
    { label: 'File Size', value: `${(bytes.byteLength / 1024).toFixed(1)} KB` },
  ];
  let score = 100;

  if (kind === 'pdf') {
    const rawLatin = new TextDecoder('latin1').decode(bytes);
    const headerMatch = rawLatin.slice(0, 16).match(/%PDF-(\d\.\d)/);
    specs.push({
      label: 'PDF Spec',
      value: headerMatch ? `PDF ${headerMatch[1]}` : 'Non-Standard Header',
    });

    const hasJs = /\/JS\b|\/JavaScript\b/i.test(rawLatin);
    const hasOpenAction = /\/OpenAction\b/i.test(rawLatin);
    const hasEncrypt = /\/Encrypt\b/i.test(rawLatin);
    const hasEmbeddedFiles = /\/EmbeddedFiles\b/i.test(rawLatin);

    if (hasJs || hasOpenAction) {
      score -= 28;
      findings.push({
        id: 'active-scripts',
        label: 'Active PDF Scripts / OpenAction Triggers',
        detail: `Detected ${hasJs ? '/JavaScript ' : ''}${hasOpenAction ? '/OpenAction' : ''} markers in raw object stream.`,
        severity: 'high',
        remediationToolId: 'pdf-26-sanitize',
        remediationLabel: 'Fix with #26 Sanitize PDF',
      });
    } else {
      findings.push({
        id: 'active-scripts-ok',
        label: 'No Embedded JavaScript / OpenAction',
        detail: 'Object catalog is free of active execution scripts.',
        severity: 'ok',
      });
    }

    if (hasEmbeddedFiles) {
      score -= 10;
      findings.push({
        id: 'embedded-files',
        label: 'Embedded Attachment Stream Present',
        detail: 'Document contains /EmbeddedFiles stream.',
        severity: 'medium',
        remediationToolId: 'pdf-26-sanitize',
        remediationLabel: 'Strip with #26 Sanitize',
      });
    }

    if (hasEncrypt) {
      specs.push({ label: 'Security', value: 'Encrypted Object Tree' });
      findings.push({
        id: 'encrypted',
        label: 'Password / Permissions Lock Detected',
        detail: 'File carries an /Encrypt dictionary.',
        severity: 'medium',
        remediationToolId: 'pdf-40-decrypt',
        remediationLabel: 'Unlock in #40 Decrypt',
      });
    }

    try {
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const pages = doc.getPages();
      specs.push({ label: 'Page Count', value: `${pages.length}` });
      if (pages.length > 0) {
        const s0 = pages[0].getSize();
        specs.push({
          label: 'Page Box',
          value: `${Math.round(s0.width)}×${Math.round(s0.height)} pt`,
        });
        const mixed = pages.some((p) => {
          const s = p.getSize();
          return Math.abs(s.width - s0.width) > 12 || Math.abs(s.height - s0.height) > 12;
        });
        if (mixed) {
          score -= 8;
          findings.push({
            id: 'mixed-sizes',
            label: 'Mixed Page Dimensions',
            detail: 'Document mixes multiple page dimensions across sheets.',
            severity: 'medium',
            remediationToolId: 'pdf-11-resize',
            remediationLabel: 'Normalize in #11 Resize',
          });
        }
      }

      const leakedMeta = [
        doc.getAuthor() ? `Author: "${doc.getAuthor()}"` : '',
        doc.getCreator() ? `Creator: "${doc.getCreator()}"` : '',
        doc.getProducer() ? `Producer: "${doc.getProducer()}"` : '',
      ].filter(Boolean);

      if (leakedMeta.length > 0) {
        score -= 14;
        findings.push({
          id: 'metadata-leak',
          label: 'Document Metadata Disclosure',
          detail: `Embedded identity tags found (${leakedMeta.join(' · ')}).`,
          severity: 'medium',
          remediationToolId: 'pdf-26-sanitize',
          remediationLabel: 'Clean in #26 Sanitize',
        });
      } else {
        findings.push({
          id: 'metadata-clean',
          label: 'Clean Document Info Dictionary',
          detail: 'No author or generator metadata leaks found.',
          severity: 'ok',
        });
      }

      try {
        const fieldCount = doc.getForm().getFields().length;
        specs.push({ label: 'AcroForm Fields', value: `${fieldCount}` });
        if (fieldCount > 0) {
          findings.push({
            id: 'unflattened-forms',
            label: `${fieldCount} Interactive AcroForm Field(s)`,
            detail: 'Form inputs remain editable unless flattened before distribution.',
            severity: 'medium',
            remediationToolId: 'pdf-32-flatten',
            remediationLabel: 'Flatten in #32',
          });
        }
      } catch {
        // ignore missing AcroForm
      }
    } catch {
      specs.push({ label: 'Parser', value: 'Protected / Binary PDF' });
    }
  } else {
    specs.push({ label: 'Dimensions', value: dimensions || 'Auto' });
    const headerHex = Array.from(bytes.slice(0, 12))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const format = headerHex.startsWith('89504e47')
      ? 'PNG'
      : headerHex.startsWith('ffd8ff')
      ? 'JPEG'
      : headerHex.startsWith('52494646')
      ? 'WebP / RIFF'
      : headerHex.startsWith('47494638')
      ? 'GIF'
      : 'Image Raster';
    specs.push({ label: 'Container', value: format });

    const latinSample = new TextDecoder('latin1').decode(bytes.slice(0, Math.min(bytes.byteLength, 65536)));
    const hasExifOrText = /Exif\0|Photoshop 3\.0|eXIf|tEXt|iTXt|XML:com\.adobe\.xmp/i.test(latinSample);
    if (hasExifOrText) {
      score -= 18;
      findings.push({
        id: 'exif-metadata',
        label: 'EXIF / XMP / Text Chunks Detected',
        detail: 'Image header carries embedded device/camera or editing tags.',
        severity: 'medium',
        remediationToolId: 'img-38-exif-viewer',
        remediationLabel: 'Inspect/Strip in #38 EXIF',
      });
    } else {
      findings.push({
        id: 'exif-clean',
        label: 'Clean Header Metadata',
        detail: 'No EXIF camera or XMP blocks found in leading binary header.',
        severity: 'ok',
      });
    }

    if (bytes.byteLength > 2.5 * 1024 * 1024) {
      score -= 12;
      findings.push({
        id: 'heavy-payload',
        label: 'Heavy Uncompressed Payload',
        detail: `File exceeds 2.5 MB (${(bytes.byteLength / (1024 * 1024)).toFixed(2)} MB). Converting/compressing saves bandwidth.`,
        severity: 'medium',
        remediationToolId: 'img-4-compress',
        remediationLabel: 'Optimize in #4 Compress',
      });
    } else {
      findings.push({
        id: 'payload-ok',
        label: 'Optimal Delivery Footprint',
        detail: 'File weight is well within fast mobile/web bounds.',
        severity: 'ok',
      });
    }
  }

  return {
    fileName,
    kind,
    sizeBytes: bytes.byteLength,
    auditedAt: new Date().toLocaleTimeString(),
    score: Math.max(0, Math.min(100, score)),
    specs,
    findings,
  };
}

export function applyOutputFilenameRule(
  originalOutputName: string,
  sourceInputName: string | undefined,
  tool: StudioTool,
  rule?: OutputFilenameRule,
  dimensions?: string
): string {
  if (!rule?.enabled || !rule.pattern.trim()) return originalOutputName;
  const dotIdx = originalOutputName.lastIndexOf('.');
  const ext = dotIdx > 0 ? originalOutputName.slice(dotIdx + 1) : tool.outputExt || 'bin';
  const baseOut = dotIdx > 0 ? originalOutputName.slice(0, dotIdx) : originalOutputName;

  const srcBase = sourceInputName
    ? sourceInputName.replace(/\.[^/.]+$/, '')
    : baseOut;
  const sanitizeSegment = (s: string) =>
    s
      .replace(/[^a-zA-Z0-9._-]+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '') || 'fileworks';

  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  const timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '');
  const dimsClean = sanitizeSegment((dimensions || 'auto').replace(/\s+/g, ''));
  const toolSlug = sanitizeSegment(`t${tool.number}_${tool.name.slice(0, 18).toLowerCase()}`);

  const rendered = rule.pattern
    .replace(/\{orig\}/gi, sanitizeSegment(srcBase))
    .replace(/\{tool\}/gi, toolSlug)
    .replace(/\{date\}/gi, dateStr)
    .replace(/\{time\}/gi, timeStr)
    .replace(/\{dims\}/gi, dimsClean)
    .replace(/\{ext\}/gi, ext);

  const safeRendered = sanitizeSegment(rendered.replace(new RegExp(`\\.${ext}$`, 'i'), ''));
  return `${safeRendered}.${ext}`;
}

export interface WorkspaceRecipeSnapshot {
  schema: 'fileworks-recipe-v1' | 'forma-studio-recipe-v1';
  exportedAt: string;
  pinnedToolIds: string[];
  customNamedToolPresets: Record<string, SavedNamedToolPreset[]>;
  customPipelinePresets: SavedPipelinePreset[];
  outputFilenameRule: OutputFilenameRule;
}

export function buildWorkspaceRecipeJson(payload: Omit<WorkspaceRecipeSnapshot, 'schema' | 'exportedAt'>): string {
  const doc: WorkspaceRecipeSnapshot = {
    schema: 'fileworks-recipe-v1',
    exportedAt: new Date().toISOString(),
    ...payload,
  };
  return JSON.stringify(doc, null, 2);
}

export function parseWorkspaceRecipeJson(rawText: string): WorkspaceRecipeSnapshot {
  const parsed = JSON.parse(rawText);
  if (!parsed || (parsed.schema !== 'fileworks-recipe-v1' && parsed.schema !== 'forma-studio-recipe-v1')) {
    throw new Error('Invalid recipe file. Expected a FileWorks Workspace Recipe (.fileworks-recipe.json).');
  }
  return {
    schema: 'fileworks-recipe-v1',
    exportedAt: String(parsed.exportedAt || new Date().toISOString()),
    pinnedToolIds: Array.isArray(parsed.pinnedToolIds) ? parsed.pinnedToolIds : [],
    customNamedToolPresets:
      parsed.customNamedToolPresets && typeof parsed.customNamedToolPresets === 'object'
        ? parsed.customNamedToolPresets
        : {},
    customPipelinePresets: Array.isArray(parsed.customPipelinePresets)
      ? parsed.customPipelinePresets
      : [],
    outputFilenameRule:
      parsed.outputFilenameRule && typeof parsed.outputFilenameRule === 'object'
        ? {
            enabled: Boolean(parsed.outputFilenameRule.enabled),
            pattern: String(parsed.outputFilenameRule.pattern || '{orig}_{tool}'),
          }
        : { enabled: false, pattern: '{orig}_{tool}' },
  };
}
