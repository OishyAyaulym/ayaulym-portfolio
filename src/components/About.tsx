import { GraduationCap } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Reveal';

export function About() {
  const { t } = useLang();

  const stats = [
    { value: t.about.stats.gpa.value, label: t.about.stats.gpa.label },
    { value: t.about.stats.agents.value, label: t.about.stats.agents.label },
    { value: t.about.stats.langs.value, label: t.about.stats.langs.label },
  ];

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400">
            {t.about.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t.about.title}</h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-start">
          <Reveal delay={80}>
            <div className="space-y-4 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 p-4 transition-colors hover:border-pink-500/30"
                >
                  <p className="text-gradient font-display text-2xl font-semibold">{s.value}</p>
                  <p className="mt-1 text-xs leading-snug text-neutral-500 dark:text-neutral-400">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <div className="mt-10 flex items-center gap-2 text-xs text-neutral-400 dark:text-neutral-500">
            <GraduationCap className="size-4" aria-hidden />
            Kazakh-British Technical University · EPAM Systems · Home Credit Bank
          </div>
        </Reveal>
      </div>
    </section>
  );
}
