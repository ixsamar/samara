import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Cpu,
  FileText,
  FolderOpen,
  Github,
  GraduationCap,
  Home as HomeIcon,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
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

      {/* Mobile Floating Compact Menu Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Tap-outside dimmed backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-30 bg-black/45 backdrop-blur-[2px]"
              style={{ top: 'calc(4rem + var(--safe-top))' }}
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed inset-x-3 z-30 rounded-[18px] border border-[var(--border)] bg-[var(--surface)]/98 backdrop-blur-xl p-3.5 shadow-[0_18px_48px_rgba(0,0,0,0.35)]"
              style={{ top: 'calc(4.5rem + var(--safe-top))' }}
            >
              <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  const isContact = item.id === 'contact';
                  const Icon =
                    item.id === 'hero'
                      ? HomeIcon
                      : item.id === 'work'
                      ? Briefcase
                      : item.id === 'experience'
                      ? Building2
                      : item.id === 'education'
                      ? GraduationCap
                      : item.id === 'skills'
                      ? Cpu
                      : item.id === 'off-the-clock'
                      ? FolderOpen
                      : Mail;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`${
                        item.id === 'off-the-clock' ? 'hidden sm:flex' : 'flex'
                      } items-center justify-between gap-2 rounded-[11px] px-3 py-2.5 text-[0.82rem] min-h-[40px] border transition-all active:scale-[0.98] ${
                        isContact ? 'sm:col-span-2' : ''
                      } ${
                        isActive
                          ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)] font-semibold shadow-2xs'
                          : 'bg-[var(--bg)]/65 text-[var(--ink-secondary)] border-[var(--border)]/70 hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 stroke-[1.85] ${
                            isActive ? 'opacity-95' : 'text-[var(--ink-muted)]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {isContact && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[0.58rem] font-medium shrink-0 ${
                            isActive
                              ? 'bg-emerald-500/20 text-emerald-300 dark:text-emerald-700'
                              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Open
                        </span>
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-3 pt-3 border-t border-dashed border-[var(--border)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[var(--ink)] text-[var(--bg)] px-3 py-2 text-[0.78rem] font-semibold min-h-[38px] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Resume</span>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg)]/65 text-[#0a66c2] dark:text-[#60a5fa] active:bg-[var(--surface-muted)]"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4 stroke-[1.8]" />
                  </a>
                  <a
                    href={`https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg)]/65 text-emerald-600 dark:text-emerald-400 active:bg-[var(--surface-muted)]"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[1.8]" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg)]/65 text-[var(--ink)] active:bg-[var(--surface-muted)]"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4 stroke-[1.8]" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg)]/65 text-rose-500 dark:text-rose-400 active:bg-[var(--surface-muted)]"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4 stroke-[1.8]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
