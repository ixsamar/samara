import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Download,
  ExternalLink,
  FileText,
  Moon,
  Share2,
  Sun,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE } from '../../data/profile';

interface ResumeViewerProps {
  onBack: () => void;
}

const RESUME_PDF_URL = './Samara_Resume.pdf';

export function ResumeViewer({ onBack }: ResumeViewerProps) {
  const { theme, toggleTheme } = useTheme();
  const [sharedState, setSharedState] = useState<'idle' | 'copied'>('idle');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  const handleShare = async () => {
    const fullUrl = new URL(RESUME_PDF_URL, window.location.href).href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${PROFILE.name} — Resume`,
          text: `${PROFILE.name} · ${PROFILE.role}`,
          url: fullUrl,
        });
        return;
      } catch {
        // User cancelled or share blocked — fall through to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(fullUrl);
      setSharedState('copied');
      window.setTimeout(() => setSharedState('idle'), 2000);
    } catch {
      // Fallback ignored in restricted WebViews
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--bg)] text-[var(--ink)] overflow-y-auto overscroll-contain"
    >
      {/* Sticky Top Header — matches full-screen More Info (ProjectDetails) */}
      <header
        className="sticky top-0 z-20 shrink-0 border-b border-[var(--border)] bg-[var(--bg)]/94 backdrop-blur-md"
        style={{ paddingTop: 'var(--safe-top)' }}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12 xl:px-14">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[0.86rem] font-medium text-[var(--ink)] hover:border-[var(--ink-muted)] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5 min-w-0">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-rose-500">
                <FileText className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.92rem] font-semibold text-[var(--ink)] truncate leading-tight">
                  {PROFILE.name} — Resume
                </p>
                <p className="text-[0.72rem] text-[var(--ink-muted)] truncate leading-tight">
                  {PROFILE.role} · PDF
                </p>
              </div>
            </div>
          </div>

          {/* Right Action Controls: Share, Open, Download, Theme Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-3.5 py-1.5 text-[0.82rem] font-medium text-[var(--ink)] hover:border-[var(--ink-muted)] transition-colors cursor-pointer"
              title="Share resume link"
            >
              {sharedState === 'copied' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="hidden sm:inline text-emerald-600 dark:text-emerald-400">
                    Copied
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Open PDF in new tab"
              title="Open in new tab"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--ink-muted)] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={RESUME_PDF_URL}
              download={`${PROFILE.name}_Resume.pdf`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] text-[var(--bg)] px-3.5 sm:px-4 py-1.5 text-[0.82rem] font-semibold hover:opacity-88 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Centered PDF Reader */}
      <main
        className="flex-1 flex flex-col items-center px-3 sm:px-6 lg:px-10 py-4 sm:py-6"
        style={{ paddingBottom: 'calc(1.5rem + var(--safe-bottom))' }}
      >
        <div className="w-full max-w-[960px] flex-1 flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg overflow-hidden">
          <iframe
            src={`${RESUME_PDF_URL}#view=Fit&toolbar=1&navpanes=0`}
            title={`${PROFILE.name} Resume PDF`}
            className="w-full flex-1 min-h-[calc(100dvh-128px)] bg-white"
          />
        </div>

        {/* Helpful mobile/WebView fallback bar */}
        <p className="mt-3 text-center text-[0.78rem] text-[var(--ink-muted)]">
          Can&apos;t see the embedded PDF on this device?{' '}
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noreferrer"
            className="underline text-[var(--ink)] hover:opacity-75"
          >
            Open PDF directly
          </a>{' '}
          or{' '}
          <a
            href={RESUME_PDF_URL}
            download={`${PROFILE.name}_Resume.pdf`}
            className="underline text-[var(--ink)] hover:opacity-75"
          >
            download a copy
          </a>
          .
        </p>
      </main>
    </motion.div>
  );
}
