import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { isSoundEnabled, subscribeSound, toggleSound } from '../../utils/sounds';
import { PROFILE } from '../../data/profile';

export interface NavItem {
  id: string;
  label: string;
  activeColor: string;
  underlineColor: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', activeColor: 'text-[var(--ink)]', underlineColor: 'bg-[var(--ink)]' },
  { id: 'work', label: 'Projects', activeColor: 'text-[var(--ink)]', underlineColor: 'bg-[var(--ink)]' },
  { id: 'experience', label: 'Experience', activeColor: 'text-[var(--ink)]', underlineColor: 'bg-[var(--ink)]' },
  { id: 'education', label: 'Education', activeColor: 'text-[var(--ink)]', underlineColor: 'bg-[var(--ink)]' },
  { id: 'skills', label: 'Skills', activeColor: 'text-[var(--ink)]', underlineColor: 'bg-[var(--ink)]' },
  { id: 'off-the-clock', label: 'Off the clock', activeColor: 'text-[var(--ink)]', underlineColor: 'bg-[var(--ink)]' },
  { id: 'contact', label: 'Contact', activeColor: 'text-[var(--ink)]', underlineColor: 'bg-[var(--ink)]' },
];

interface HeaderProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
  onOpenResume: () => void;
}

export function Header({ activeSection, onSelectSection, onOpenResume }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  useEffect(() => subscribeSound(setSoundOn), []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onSelectSection(id);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Fixed Top Navigation Bar (Arpit Bhayani style) */}
      <header
        className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-md transition-colors"
        style={{ paddingTop: 'var(--safe-top)' }}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12 xl:px-14">
          {/* Left Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="font-[family-name:var(--font-serif-brand)] italic font-semibold text-[1.15rem] sm:text-[1.48rem] tracking-[-0.015em] text-[var(--ink)] hover:opacity-80 transition-opacity whitespace-nowrap"
            aria-label="Samara — Back to top"
          >
            {PROFILE.name}
          </a>

          {/* Desktop Right Nav Links + Divider + Theme Toggle */}
          <div className="hidden lg:flex items-center gap-1">
            <nav className="flex items-center gap-1" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative px-3 py-2 text-[0.92rem] font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? `${item.activeColor} font-semibold`
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {item.label}
                      {item.id === 'contact' && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"
                          title="Open to opportunities"
                        />
                      )}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="header-active-underline"
                        className={`absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full ${item.underlineColor}`}
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onOpenResume}
              className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 text-[0.92rem] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </button>

            <span className="mx-2.5 h-5 w-px bg-[var(--border)]" aria-hidden="true" />

            <button
              type="button"
              onClick={() => toggleSound()}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundOn ? 'Sound on' : 'Sound off'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-[17px] h-[17px]" /> : <VolumeX className="w-[17px] h-[17px] opacity-65" />}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
            </button>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => toggleSound()}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              className="hidden sm:inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-65" />}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-[18px] h-[18px] sm:w-5 sm:h-5" /> : <Menu className="w-[18px] h-[18px] sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden fixed inset-x-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/98 backdrop-blur-xl px-5 py-5 shadow-xl"
            style={{ top: 'calc(4rem + var(--safe-top))' }}
          >
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.95rem] min-h-[40px] transition-colors ${
                      isActive
                        ? `bg-[var(--surface-muted)] font-semibold ${item.activeColor}`
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? item.underlineColor : 'bg-transparent border border-[var(--border)]'
                        }`}
                      />
                      {item.label}
                    </span>
                    {item.id === 'contact' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Open
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] text-[var(--bg)] px-4 py-2.5 text-sm font-medium min-h-[44px]"
              >
                <FileText className="w-4 h-4" />
                View Resume
              </button>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)]"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)]"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
