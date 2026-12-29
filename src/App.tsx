import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Link as LinkIcon,
  Lock,
  Palette,
  QrCode,
  ScanLine,
  Share2,
  Shuffle,
  Sparkles,
  TriangleExclamationPoint,
  X,
} from 'lucide-react';
import { renderQr, type RenderInfo, type RenderOptions } from './qr/render';
import {
  DEFAULT_SHAPE,
  DEFAULT_THEME,
  INK_PRESETS,
  PATTERN_OPTIONS,
  SHAPE_OPTIONS,
  THEMES,
  getTheme,
  type PatternShape,
  type QrShape,
  type ThemeId,
} from './qr/themes';
import { contrastRatio } from './lib/color';
import { parseLink } from './lib/url';

const DEFAULT_INPUT = 'https://example.com';
const PREVIEW_SIZE = 1200;
const EXPORT_SIZE = 2000;
const MAX_LINK_LENGTH = 500;

const STAR_PATH = 'M10 2.4l2.35 4.76 5.25.76-3.8 3.7.9 5.24L10 14.38l-4.7 2.48.9-5.24-3.8-3.7 5.25-.76z';
const HEART_PATH = 'M10 17.3S3.2 13 3.2 8.6A3.9 3.9 0 0 1 10 6a3.9 3.9 0 0 1 6.8 2.6c0 4.4-6.8 8.7-6.8 8.7z';

function PatternGlyph({ shape }: { shape: PatternShape }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="currentColor">
      {shape === 'auto' && (
        <>
          <rect x="2.6" y="2.6" width="6" height="6" rx="1.9" />
          <rect x="11.4" y="2.6" width="6" height="6" rx="1.9" />
          <rect x="2.6" y="11.4" width="6" height="6" rx="1.9" />
          <path d="M14.5 10.3l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" />
        </>
      )}
      {shape === 'rounded' && <rect x="3.4" y="3.4" width="13.2" height="13.2" rx="4.2" />}
      {shape === 'dots' && (
        <>
          <circle cx="10" cy="10" r="5.8" />
          <circle cx="3.4" cy="3.8" r="1.4" />
          <circle cx="16.4" cy="4.2" r="1.4" />
          <circle cx="4.2" cy="16.2" r="1.4" />
        </>
      )}
      {shape === 'stars' && <path d={STAR_PATH} />}
      {shape === 'hearts' && <path d={HEART_PATH} />}
      {shape === 'diamonds' && (
        <>
          <path d="M10 2.6 17.4 10 10 17.4 2.6 10z" />
          <path d="M10 6.6 13.4 10 10 13.4 6.6 10z" fill="rgba(255,255,255,0.55)" />
        </>
      )}
      {shape === 'hexagons' && <path d="M10 2.1 17 6.05v7.9L10 17.9 3 13.95v-7.9z" />}
      {shape === 'leaves' && <path d="M3.6 16.4C3.8 8.8 8.8 3.8 16.4 3.6c.2 7.6-4.8 12.6-12.8 12.8z" />}
    </svg>
  );
}

function ShapeGlyph({ shape }: { shape: QrShape }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="20"
      height="20"
      aria-hidden="true"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    >
      {shape === 'square' && <rect x="3.2" y="3.2" width="13.6" height="13.6" rx="3.6" />}
      {shape === 'sphere' && (
        <>
          <circle cx="10" cy="10" r="7.3" />
          <path
            d="M6.4 7.6a4.6 4.6 0 0 1 3.3-2.7"
            fill="none"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </>
      )}
      {shape === 'heart' && <path d={HEART_PATH} strokeWidth="0.8" />}
      {shape === 'triangle' && <path d="M10 2.8 18 16.6H2z" />}
      {shape === 'hexagon' && <path d="M10 2 17 6v8l-7 4-7-4V6z" />}
      {shape === 'star' && <path d="M10 1.8l2.1 6.1 6.1 2.1-6.1 2.1L10 18.2l-2.1-6.1L1.8 10l6.1-2.1z" />}
      {shape === 'cloud' && (
        <>
          <circle cx="7" cy="10.8" r="4.2" />
          <circle cx="11.6" cy="8.2" r="4.4" />
          <circle cx="14.2" cy="12" r="3.4" />
        </>
      )}
    </svg>
  );
}

const ThemeThumb = memo(function ThemeThumb({ themeId }: { themeId: ThemeId }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    try {
      renderQr(
        canvas,
        { url: 'https://example.com', themeId, shape: 'square', pattern: 'auto', ink: null, badge: true },
        176,
      );
    } catch {
      // The thumbnails are decorative; the main preview reports real errors.
    }
  }, [themeId]);

  return <canvas ref={ref} className="theme-thumb" width={176} height={176} aria-hidden="true" />;
});

type StatusTone = 'ok' | 'wait' | 'warn' | 'error';

interface Design {
  url: string;
  themeId: ThemeId;
  shape: QrShape;
  pattern: PatternShape;
  ink: string | null;
  badge: boolean;
}

/** Read a shared design from the link, so a copied address reopens the same QR. */
function readDesign(): Design {
  const fallback: Design = {
    url: DEFAULT_INPUT,
    themeId: DEFAULT_THEME,
    shape: DEFAULT_SHAPE,
    pattern: 'auto',
    ink: null,
    badge: true,
  };
  try {
    const params = new URLSearchParams(window.location.search);
    const urlParam = params.get('u');
    const themeParam = params.get('t');
    const shapeParam = params.get('s');
    const patternParam = params.get('p');
    const inkParam = params.get('i');
    const badgeParam = params.get('b');
    return {
      url: (urlParam && parseLink(urlParam).url) || fallback.url,
      themeId: THEMES.some((item) => item.id === themeParam) ? (themeParam as ThemeId) : fallback.themeId,
      shape: SHAPE_OPTIONS.some((item) => item.id === shapeParam) ? (shapeParam as QrShape) : fallback.shape,
      pattern: PATTERN_OPTIONS.some((item) => item.id === patternParam)
        ? (patternParam as PatternShape)
        : fallback.pattern,
      ink: inkParam && /^#[0-9a-f]{6}$/i.test(inkParam) ? inkParam.toLowerCase() : null,
      badge: badgeParam !== '0',
    };
  } catch {
    return fallback;
  }
}

function buildShareUrl(design: Design): string {
  const params = new URLSearchParams();
  params.set('u', design.url);
  if (design.themeId !== DEFAULT_THEME) params.set('t', design.themeId);
  if (design.shape !== DEFAULT_SHAPE) params.set('s', design.shape);
  if (design.pattern !== 'auto') params.set('p', design.pattern);
  if (design.ink) params.set('i', design.ink);
  if (!design.badge) params.set('b', '0');
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

function pngName(themeId: ThemeId, shape: QrShape): string {
  return `doodle-qr-${themeId}-${shape}.png`;
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [head, data] = dataUrl.split(',');
  const mime = /data:([^;]+)/.exec(head)?.[1] ?? 'image/png';
  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function makePngBlob(options: RenderOptions, size: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas');
      renderQr(canvas, options, size);
      const fromDataUrl = () => {
        try {
          resolve(dataUrlToBlob(canvas.toDataURL('image/png')));
        } catch (error) {
          reject(error);
        }
      };
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((blob) => (blob ? resolve(blob) : fromDataUrl()), 'image/png');
      } else {
        fromDataUrl();
      }
    } catch (error) {
      reject(error);
    }
  });
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Some browsers block the clipboard API. Try the older way below.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function triggerDownload(href: string, fileName: string): void {
  const link = document.createElement('a');
  link.href = href;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function isAbort(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export default function App() {
  const initialDesign = useMemo(readDesign, []);
  const [urlInput, setUrlInput] = useState(initialDesign.url);
  const parsed = useMemo(() => parseLink(urlInput), [urlInput]);
  const [activeUrl, setActiveUrl] = useState<string | null>(() => parseLink(initialDesign.url).url);

  const [themeId, setThemeId] = useState<ThemeId>(initialDesign.themeId);
  const [shape, setShape] = useState<QrShape>(initialDesign.shape);
  const [pattern, setPattern] = useState<PatternShape>(initialDesign.pattern);
  const [ink, setInk] = useState<string | null>(initialDesign.ink);
  const [badge, setBadge] = useState(initialDesign.badge);

  const [qrInfo, setQrInfo] = useState<RenderInfo | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState<{ text: string; tone: 'ok' | 'error' } | null>(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveImage, setSaveImage] = useState<{ url: string; name: string } | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const closeSaveRef = useRef<HTMLButtonElement>(null);
  const saveUrlRef = useRef<string | null>(null);
  const downloadTimer = useRef<number | null>(null);
  const noteTimer = useRef<number | null>(null);
  const copyTimer = useRef<number | null>(null);

  const theme = getTheme(themeId);
  const shapeLabel = SHAPE_OPTIONS.find((item) => item.id === shape)?.label ?? 'Square';
  const inkColor = ink ?? theme.ink;
  const contrastOk = contrastRatio(inkColor, theme.card) >= 4.5;
  const inkLabel = ink
    ? INK_PRESETS.find((preset) => preset.value.toLowerCase() === ink.toLowerCase())?.name ?? 'Custom ink'
    : 'Theme ink';
  const isCustomInk = ink !== null && !INK_PRESETS.some((preset) => preset.value.toLowerCase() === ink.toLowerCase());

  // Give typing a short moment to settle before redrawing.
  useEffect(() => {
    if (!parsed.url) {
      const timer = window.setTimeout(() => setActiveUrl(null), 120);
      return () => window.clearTimeout(timer);
    }
    const nextUrl = parsed.url;
    const timer = window.setTimeout(() => setActiveUrl(nextUrl), 90);
    return () => window.clearTimeout(timer);
  }, [parsed.url]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!activeUrl) {
      setQrInfo(null);
      setRenderError(null);
      return;
    }
    if (!canvas) return;
    const frame = requestAnimationFrame(() => {
      try {
        const info = renderQr(canvas, { url: activeUrl, themeId, shape, pattern, ink, badge }, PREVIEW_SIZE);
        setQrInfo(info);
        setRenderError(null);
      } catch (error) {
        setQrInfo(null);
        setRenderError(error instanceof Error ? error.message : 'Could not draw this QR code.');
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [activeUrl, themeId, shape, pattern, ink, badge]);

  // Keep the address bar in step with the design, so copying the link shares it.
  useEffect(() => {
    if (!activeUrl) return;
    const timer = window.setTimeout(() => {
      try {
        window.history.replaceState(
          null,
          '',
          buildShareUrl({ url: activeUrl, themeId, shape, pattern, ink, badge }),
        );
      } catch {
        // Some embeds block address changes. Share still copies the link.
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [activeUrl, themeId, shape, pattern, ink, badge]);

  useEffect(() => {
    setDownloaded(false);
    setDownloadError(null);
  }, [activeUrl, themeId, shape, pattern, ink, badge]);

  const closeSave = useCallback(() => {
    setSaveOpen(false);
    setSaveImage(null);
    setLinkCopied(false);
    const old = saveUrlRef.current;
    saveUrlRef.current = null;
    if (old) window.setTimeout(() => URL.revokeObjectURL(old), 1500);
  }, []);

  useEffect(() => {
    if (!saveOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSave();
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeSaveRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [saveOpen, closeSave]);

  useEffect(
    () => () => {
      if (downloadTimer.current) window.clearTimeout(downloadTimer.current);
      if (noteTimer.current) window.clearTimeout(noteTimer.current);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      if (saveUrlRef.current) URL.revokeObjectURL(saveUrlRef.current);
    },
    [],
  );

  const updating = Boolean(parsed.url) && parsed.url !== activeUrl;
  const showCanvas = Boolean(activeUrl) && Boolean(parsed.url) && !renderError;
  const canDownload =
    Boolean(parsed.url) && parsed.url === activeUrl && Boolean(qrInfo) && !renderError && contrastOk;

  let tone: StatusTone = 'ok';
  let statusText = 'Ready to scan';
  if (!parsed.url) {
    tone = 'error';
    statusText = parsed.error ?? 'Add a valid link.';
  } else if (renderError) {
    tone = 'error';
    statusText = 'Could not draw this QR.';
  } else if (updating || !qrInfo) {
    tone = 'wait';
    statusText = 'Updating preview…';
  } else if (!contrastOk) {
    tone = 'warn';
    statusText = 'Low contrast — pick a darker ink';
  }

  const handleClear = () => {
    setUrlInput('');
    inputRef.current?.focus();
  };

  const handleShuffle = () => {
    const choices = THEMES.filter((item) => item.id !== themeId);
    const nextTheme = choices[Math.floor(Math.random() * choices.length)];
    const patterns: PatternShape[] = [
      'auto', 'auto', 'rounded', 'dots', 'stars', 'hearts', 'diamonds', 'hexagons', 'leaves',
    ];
    const shapes: QrShape[] = ['square', 'square', 'sphere', 'heart', 'triangle', 'hexagon', 'star', 'cloud'];
    setThemeId(nextTheme.id);
    setPattern(patterns[Math.floor(Math.random() * patterns.length)]);
    setShape(shapes[Math.floor(Math.random() * shapes.length)]);
    setInk(null);
    setBadge(true);
  };

  const showNote = (text: string, noteTone: 'ok' | 'error') => {
    setNote({ text, tone: noteTone });
    if (noteTimer.current) window.clearTimeout(noteTimer.current);
    noteTimer.current = window.setTimeout(() => setNote(null), 3600);
  };

  const handleDownload = async () => {
    const url = parsed.url;
    if (!url || !canDownload || saving) return;
    setDownloadError(null);
    setSaving(true);
    const options: RenderOptions = { url, themeId, shape, pattern, ink, badge };
    const fileName = pngName(themeId, shape);
    try {
      const blob = await makePngBlob(options, EXPORT_SIZE);
      const objectUrl = URL.createObjectURL(blob);
      const old = saveUrlRef.current;
      saveUrlRef.current = objectUrl;
      setLinkCopied(false);
      setSaveImage({ url: objectUrl, name: fileName });
      setSaveOpen(true);
      // Start the normal download. The panel that just opened shows the image
      // too, so the QR can still be saved by hand if a browser or embed blocks it.
      triggerDownload(objectUrl, fileName);
      if (old) window.setTimeout(() => URL.revokeObjectURL(old), 1500);
      setDownloaded(true);
      if (downloadTimer.current) window.clearTimeout(downloadTimer.current);
      downloadTimer.current = window.setTimeout(() => setDownloaded(false), 2600);
    } catch (error) {
      setDownloadError(error instanceof Error ? error.message : 'Could not export the image.');
    } finally {
      setSaving(false);
    }
  };

  const handleShare = async () => {
    const url = parsed.url;
    if (!url || !canDownload) return;
    const design: Design = { url, themeId, shape, pattern, ink, badge };
    const shareUrl = buildShareUrl(design);
    const text = `A ${theme.name} QR code made with Doodle QR`;
    const shareNav = navigator as Navigator & {
      share?: (data: ShareData) => Promise<void>;
      canShare?: (data: ShareData) => boolean;
    };
    setNote(null);

    if (typeof shareNav.share === 'function') {
      try {
        let file: File | null = null;
        try {
          const blob = await makePngBlob({ ...design }, EXPORT_SIZE);
          file = new File([blob], pngName(themeId, shape), { type: 'image/png' });
        } catch {
          file = null;
        }
        const canShareFile =
          file !== null &&
          (typeof shareNav.canShare !== 'function' || shareNav.canShare({ files: [file] }));
        if (canShareFile && file) await shareNav.share({ files: [file], title: 'Doodle QR', text });
        else await shareNav.share({ title: 'Doodle QR', text, url: shareUrl });
        showNote('Shared!', 'ok');
        return;
      } catch (error) {
        if (isAbort(error)) return;
        // Sharing was blocked. Copy the link instead.
      }
    }
    const copied = await copyText(shareUrl);
    showNote(
      copied ? 'Share link copied! Send it to anyone.' : 'Could not copy the link. Copy it from the address bar.',
      copied ? 'ok' : 'error',
    );
  };

  const handleCopyLink = async () => {
    const url = parsed.url;
    if (!url || !canDownload) return;
    const copied = await copyText(buildShareUrl({ url, themeId, shape, pattern, ink, badge }));
    if (!copied) {
      showNote('Could not copy the link. Copy it from the address bar.', 'error');
      return;
    }
    setLinkCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setLinkCopied(false), 3000);
  };

  return (
    <div className="app" id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Doodle QR home">
          <span className="brand-mark">
            <QrCode size={25} strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span className="brand-name">Doodle QR</span>
          <span className="brand-tag">Studio</span>
        </a>
        <div className="top-meta">
          <span className="meta-pill">
            <Lock size={13} aria-hidden="true" />
            Runs in your browser
          </span>
          <span className="meta-pill meta-hide">
            <ScanLine size={13} aria-hidden="true" />
            Made to scan
          </span>
        </div>
      </header>

      <main>
        <section className="intro">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Custom QR studio
          </span>
          <h1>
            Turn any link into a{' '}
            <span className="hl">
              little character.
              <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                <path d="M5 11 C 40 3, 72 14, 110 8 S 178 3, 214 9 S 270 14, 296 5" />
              </svg>
            </span>
          </h1>
          <p>
            Pick a cartoon and a shape, add your link, then download or share a real QR code that scans. No
            account and no watermark.
          </p>
        </section>

        <div className="studio">
          <section className="panel controls" aria-label="QR designer">
            <div className="control-section">
              <div className="section-head">
                <span className="step-num" aria-hidden="true">
                  1
                </span>
                <label className="section-title" htmlFor="link-input">
                  Paste your link
                </label>
              </div>
              <div className={`url-box ${parsed.error ? 'has-error' : ''}`}>
                <LinkIcon size={19} aria-hidden="true" className="url-icon" />
                <input
                  ref={inputRef}
                  id="link-input"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={MAX_LINK_LENGTH}
                  placeholder="example.com/my-page"
                  value={urlInput}
                  onChange={(event) => setUrlInput(event.target.value)}
                  aria-invalid={Boolean(parsed.error)}
                  aria-describedby="link-help"
                />
                {urlInput.length > 0 && (
                  <button type="button" className="clear-btn" onClick={handleClear} aria-label="Clear link">
                    <X size={16} strokeWidth={2.8} aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="field-meta" id="link-help">
                {parsed.error ? (
                  <span className="field-error">
                    <TriangleExclamationPoint size={14} aria-hidden="true" />
                    {parsed.error}
                  </span>
                ) : (
                  <span>No https:// at the start? We add it for you.</span>
                )}
                <span className="counter">
                  {urlInput.length}/{MAX_LINK_LENGTH}
                </span>
              </div>
            </div>

            <div className="control-section">
              <div className="section-head">
                <span className="step-num" aria-hidden="true">
                  2
                </span>
                <h2 className="section-title" id="theme-label">
                  Pick a character
                </h2>
                <button type="button" className="text-btn" onClick={handleShuffle}>
                  <Shuffle size={14} aria-hidden="true" />
                  Surprise me
                </button>
              </div>
              <div className="theme-grid" role="group" aria-labelledby="theme-label">
                {THEMES.map((item) => {
                  const selected = item.id === themeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`theme-btn ${selected ? 'selected' : ''}`}
                      aria-pressed={selected}
                      aria-label={`${item.name} theme`}
                      title={item.tagline}
                      onClick={() => setThemeId(item.id)}
                    >
                      <ThemeThumb themeId={item.id} />
                      <span className="theme-name">{item.name}</span>
                      <span className="theme-check" aria-hidden="true">
                        <Check size={12} strokeWidth={3.6} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="control-section">
              <div className="section-head">
                <span className="step-num" aria-hidden="true">
                  3
                </span>
                <h2 className="section-title">Make it yours</h2>
              </div>

              <p className="field-label" id="shape-label">
                QR shape
              </p>
              <div className="shape-grid" role="group" aria-labelledby="shape-label">
                {SHAPE_OPTIONS.map((option) => {
                  const selected = shape === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={`shape-btn ${selected ? 'selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setShape(option.id)}
                    >
                      <ShapeGlyph shape={option.id} />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="field-label second-label" id="pattern-label">
                Pattern
              </p>
              <div className="pattern-grid" role="group" aria-labelledby="pattern-label">
                {PATTERN_OPTIONS.map((option) => {
                  const selected = pattern === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={`pattern-btn ${selected ? 'selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setPattern(option.id)}
                    >
                      <PatternGlyph shape={option.id} />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="ink-row">
                <span className="field-label ink-title">QR ink</span>
                <div className="swatches" role="group" aria-label="QR ink color">
                  <button
                    type="button"
                    className={`swatch auto ${ink === null ? 'selected' : ''}`}
                    aria-pressed={ink === null}
                    aria-label="Use theme ink"
                    title="Theme ink"
                    onClick={() => setInk(null)}
                  >
                    <Palette size={13} strokeWidth={2.4} aria-hidden="true" />
                  </button>
                  {INK_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      className={`swatch ${ink?.toLowerCase() === preset.value.toLowerCase() ? 'selected' : ''}`}
                      style={{ background: preset.value }}
                      aria-pressed={ink?.toLowerCase() === preset.value.toLowerCase()}
                      aria-label={`${preset.name} ink`}
                      title={preset.name}
                      onClick={() => setInk(preset.value)}
                    />
                  ))}
                  <label
                    className={`swatch custom ${isCustomInk ? 'selected' : ''}`}
                    title="Custom ink"
                  >
                    <input
                      type="color"
                      value={ink ?? theme.ink}
                      aria-label="Custom ink color"
                      onChange={(event) => setInk(event.target.value)}
                    />
                    <Palette size={13} strokeWidth={2.4} aria-hidden="true" />
                  </label>
                </div>
                <span className="ink-name">{inkLabel}</span>
              </div>
              {!contrastOk && (
                <p className="ink-warning" role="alert">
                  <TriangleExclamationPoint size={14} aria-hidden="true" />
                  Too light for this card. Pick a darker ink so phones can read it.
                </p>
              )}

              <div className="toggle-row">
                <div className="toggle-copy">
                  <strong id="badge-title">Center character</strong>
                  <span>Adds a small sticker in the middle. Error correction keeps the code readable.</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={badge}
                  aria-labelledby="badge-title"
                  className={`switch ${badge ? 'on' : ''}`}
                  onClick={() => setBadge((value) => !value)}
                >
                  <span className="switch-knob" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          <section className="preview-panel" aria-label="QR preview and download">
            <div className="preview-top">
              <div className="preview-title">
                <span className="live-dot" aria-hidden="true" />
                Live preview
              </div>
              <div className="chips">
                <span className="chip">
                  <span className="chip-dot" style={{ background: theme.accent }} aria-hidden="true" />
                  {theme.name}
                </span>
                <span className="chip chip-shape">{shapeLabel}</span>
                {qrInfo && !updating && (
                  <span className="chip chip-version">v{qrInfo.version}</span>
                )}
              </div>
            </div>

            <div
              className="stage"
              style={{ background: `linear-gradient(140deg, ${theme.bg[0]}, ${theme.bg[1]})` }}
              aria-busy={updating}
            >
              {showCanvas ? (
                <div className={`canvas-wrap ${updating ? 'is-updating' : ''}`}>
                  <canvas
                    ref={canvasRef}
                    className="qr-canvas"
                    width={PREVIEW_SIZE}
                    height={PREVIEW_SIZE}
                    role="img"
                    aria-label={`${theme.name} ${shapeLabel} QR code${activeUrl ? ` for ${activeUrl}` : ''}`}
                  />
                </div>
              ) : (
                <div className="stage-empty">
                  <div className="stage-empty-card">
                    <span className="empty-icon">
                      <QrCode size={38} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <p>
                      {renderError
                        ? 'That code did not render.'
                        : parsed.error
                          ? 'Your QR will pop up here.'
                          : 'Getting your QR ready…'}
                    </p>
                    <span>
                      {renderError
                        ? 'Try a shorter link, or pick another theme.'
                        : parsed.error
                          ? 'Add a valid web link and it shows up right here.'
                          : 'One moment.'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="status-row">
              <div className={`status-pill ${tone}`} role="status">
                <span className="status-dot" aria-hidden="true" />
                {statusText}
              </div>
              <div className="export-meta">
                <ScanLine size={15} aria-hidden="true" />
                PNG · {EXPORT_SIZE} × {EXPORT_SIZE}
              </div>
            </div>

            <p className="tagline">“{theme.tagline}”</p>

            <div className="actions">
              <button
                type="button"
                className="btn-primary"
                onClick={handleDownload}
                disabled={!canDownload || saving}
              >
                {downloaded ? (
                  <Check size={20} strokeWidth={2.8} aria-hidden="true" />
                ) : (
                  <Download size={20} strokeWidth={2.5} aria-hidden="true" />
                )}
                {saving ? 'Making PNG…' : downloaded ? 'Saved to downloads!' : 'Download PNG'}
                {!downloaded && !saving && <span className="size-tag">{EXPORT_SIZE}px</span>}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleShare}
                disabled={!canDownload}
                title="Share the QR image or its link"
              >
                <Share2 size={19} strokeWidth={2.4} aria-hidden="true" />
                Share
              </button>
              <button
                type="button"
                className="btn-shuffle"
                onClick={handleShuffle}
                aria-label="Surprise me with a random style"
                title="Surprise me"
              >
                <Shuffle size={20} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </div>
            {note && (
              <p className={`share-note ${note.tone}`} role="status">
                {note.tone === 'ok' ? (
                  <Check size={14} strokeWidth={2.8} aria-hidden="true" />
                ) : (
                  <TriangleExclamationPoint size={14} aria-hidden="true" />
                )}
                {note.text}
              </p>
            )}
            {downloadError && (
              <p className="download-error" role="alert">
                <TriangleExclamationPoint size={14} aria-hidden="true" />
                {downloadError}
              </p>
            )}

            <p className="tip">
              <ScanLine size={16} aria-hidden="true" />
              <span>
                <strong>Scan tip:</strong> Test with your phone camera before you print. Keep the code at
                least 3 cm wide.
              </span>
            </p>
          </section>
        </div>
      </main>

      <footer className="footer">
        <span>Doodle QR — links with a little more personality.</span>
        <span>Your link stays in your browser.</span>
      </footer>

      {saveOpen && saveImage && (
        <div className="save-backdrop" onClick={closeSave}>
          <div
            className="save-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="save-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="save-head">
              <div>
                <h2 id="save-title">Your QR is ready</h2>
                <p>
                  PNG · {EXPORT_SIZE} × {EXPORT_SIZE} px · {theme.name} · {shapeLabel}
                </p>
              </div>
              <button
                ref={closeSaveRef}
                type="button"
                className="save-close"
                onClick={closeSave}
                aria-label="Close"
              >
                <X size={18} strokeWidth={2.8} aria-hidden="true" />
              </button>
            </div>
            <div className="save-preview">
              <img src={saveImage.url} alt={`${theme.name} ${shapeLabel} QR code${activeUrl ? ` for ${activeUrl}` : ''}`} />
            </div>
            <p className="save-hint">
              The download starts on its own. If nothing was saved, <strong>press and hold the image</strong> on
              a phone, or <strong>right-click it</strong> on a computer, and pick “Save image”.
            </p>
            <div className="save-actions">
              <a className="btn-primary" href={saveImage.url} download={saveImage.name}>
                <Download size={19} strokeWidth={2.5} aria-hidden="true" />
                Download PNG
              </a>
              <button type="button" className="btn-secondary" onClick={handleCopyLink} disabled={!canDownload}>
                {linkCopied ? (
                  <Check size={18} strokeWidth={2.8} aria-hidden="true" />
                ) : (
                  <Copy size={18} strokeWidth={2.4} aria-hidden="true" />
                )}
                {linkCopied ? 'Link copied!' : 'Copy link'}
              </button>
            </div>
            <a className="save-open" href={saveImage.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={14} aria-hidden="true" />
              Open the image in a new tab
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
