import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Reveal';

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/OishyAyaulym',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ayaulym-oishy-1828ab356/',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: 'mailto:aaulymojsy@gmail.com',
    icon: Mail,
  },
];

export function Hero() {
  const { t } = useLang();

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 size-[42rem] rounded-full bg-violet-500/[0.14] dark:bg-violet-500/[0.09] blur-3xl animate-float-slow" />
        <div className="absolute top-40 -right-24 size-96 rounded-full bg-cyan-500/[0.09] dark:bg-cyan-400/[0.06] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--grid-line,220 14% 50%) / 0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--grid-line,220 14% 50%) / 0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="container-site">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-500/25 bg-pink-500/[0.07] px-3.5 py-1.5 text-xs font-medium text-pink-700 dark:text-pink-400">
            <Sparkles className="size-3.5" aria-hidden />
            Open to AI &amp; software engineering opportunities
          </span>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-8 font-mono text-sm text-neutral-500 dark:text-neutral-400">{t.hero.greeting}</p>
        </Reveal>

        <Reveal delay={140}>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            {t.hero.name}
            <span className="text-gradient">.</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-5 max-w-2xl text-base sm:text-lg font-medium text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {t.hero.title}
          </p>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-4 max-w-xl text-neutral-500 dark:text-neutral-400 leading-relaxed">{t.hero.bio}</p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fuchsia-500/30"
            >
              {t.hero.viewProjects}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-pink-500/50 hover:text-pink-600 dark:hover:text-pink-400"
            >
              {t.hero.getInTouch}
            </a>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-9 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.label === 'Email' ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
                className="grid size-11 place-items-center rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 text-neutral-500 dark:text-neutral-400 transition-all hover:-translate-y-1 hover:text-pink-600 dark:hover:text-pink-400 hover:border-pink-500/40 hover:shadow-md hover:shadow-pink-500/10"
              >
                <s.icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={440}>
          <a href="#about" className="mt-16 inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-pink-500 transition-colors">
            {t.hero.scroll}
            <ArrowDown className="size-3.5 animate-bounce" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
