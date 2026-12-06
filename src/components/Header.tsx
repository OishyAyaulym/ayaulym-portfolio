import { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X, Globe, Code2 } from 'lucide-react';
import { languages } from '@/i18n/translations';
import { useLang } from '@/i18n/LanguageContext';
import { useTheme } from '@/context/ThemeContext';

const sectionIds = ['about', 'education', 'projects', 'journey', 'personal', 'contact'] as const;
type SectionId = (typeof sectionIds)[number];

export function Header() {
  const { lang, setLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId>('about');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.2, 0.6] }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navLabels: Record<SectionId, string> = {
    about: t.nav.about,
    education: t.nav.education,
    projects: t.nav.projects,
    journey: t.nav.journey,
    personal: t.nav.personal,
    contact: t.nav.contact,
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white/85 dark:bg-neutral-950/85 backdrop-blur-lg border-b border-neutral-200/70 dark:border-neutral-800/70 shadow-sm shadow-neutral-900/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold tracking-tight" aria-label="Ayaulym Oishy — home">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-fuchsia-600 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/30">
            <Code2 className="size-4" />
          </span>
          <span className="hidden sm:block text-sm">Ayaulym&nbsp;Oishy</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                active === id
                  ? 'text-pink-600 dark:text-pink-400 bg-pink-500/10'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              {navLabels[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <div
            className="flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/80 p-0.5"
            role="group"
            aria-label="Language"
          >
            <Globe className="mx-1.5 size-3.5 text-neutral-400" aria-hidden />
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                aria-pressed={lang === l.code}
                title={l.label}
                className={`rounded-full px-2 py-1 text-[11px] font-semibold tracking-wide transition-all ${
                  lang === l.code
                    ? 'bg-pink-500 text-white shadow-sm'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                {l.short}
              </button>
            ))}
          </div>

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid size-9 place-items-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/80 text-neutral-600 dark:text-neutral-300 hover:text-pink-600 dark:hover:text-pink-400 hover:border-pink-500/40 transition-colors"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="lg:hidden grid size-9 place-items-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/80 text-neutral-600 dark:text-neutral-300"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="lg:hidden border-t border-neutral-200/70 dark:border-neutral-800/70 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-lg" aria-label="Mobile">
          <div className="container-site py-3 flex flex-col">
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active === id
                    ? 'text-pink-600 dark:text-pink-400 bg-pink-500/10'
                    : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900'
                }`}
              >
                {navLabels[id]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
