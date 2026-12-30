import {
  BookOpen,
  Code2,
  Compass,
  Github,
  Linkedin,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';

const FOOTER_LINKS = [
  {
    label: 'WhatsApp',
    href: `https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`,
    icon: MessageCircle,
    external: true,
  },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', href: PROFILE.github, icon: Github, external: true },
  { label: 'GamyamApp', href: 'https://gamyamapp.com/', icon: Compass, external: true },
  {
    label: 'BuyAnimals',
    href: 'https://buyanimals.onrender.com/',
    icon: ShoppingBag,
    external: true,
  },
  {
    label: 'Stackblitz',
    href: 'https://stackblitz.com/@SamaraSimhaReddy437',
    icon: Code2,
    external: true,
  },
  {
    label: 'Blog',
    href: 'https://electricinfotech.blogspot.com/',
    icon: BookOpen,
    external: true,
  },
];

export function SkillsFooter() {
  return (
    <footer
      className="mt-2 border-t border-[var(--border)] bg-[var(--bg)]"
      style={{ paddingBottom: 'var(--safe-bottom)' }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-14 py-4 sm:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
          <div className="text-center lg:text-left shrink-0">
            <p className="text-[0.76rem] sm:text-[0.9rem] text-[var(--ink-muted)]">
              © 2027 {PROFILE.name}.
            </p>
            <p className="text-[0.62rem] sm:text-[0.76rem] leading-relaxed sm:leading-normal text-[var(--ink-muted)]/75 mt-0.5 font-mono">
              {PROFILE.location.replace(/,\s*India$/i, '')} · {PROFILE.role}
            </p>
          </div>

          <div className="flex flex-nowrap sm:flex-wrap items-center justify-center lg:justify-end gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
            {FOOTER_LINKS.map(({ label, href, icon: Icon, external }) => {
              const hideOnMobile = label === 'WhatsApp' || label === 'LinkedIn';
              return (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className={`${
                    hideOnMobile ? 'hidden sm:inline-flex' : 'inline-flex'
                  } items-center gap-1 sm:gap-1.5 rounded-[7px] border border-black/10 dark:border-white/12 bg-white dark:bg-[#2a2a2e] px-2 sm:px-2.5 py-1 sm:py-1.5 text-[0.65rem] sm:text-[0.74rem] font-medium leading-none text-zinc-800 dark:text-zinc-100 hover:border-black/25 dark:hover:border-white/25 hover:bg-zinc-50 dark:hover:bg-[#323238] transition-colors min-h-[28px] sm:min-h-[30px] whitespace-nowrap shrink-0`}
                >
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 stroke-[1.75]" />
                  <span>{label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
