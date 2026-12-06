import { BookOpen, Clapperboard, Languages } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Reveal';

const interestIcons = [Clapperboard, BookOpen];

export function Personal() {
  const { t } = useLang();

  return (
    <section id="personal" className="py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400">
            {t.personal.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t.personal.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-fuchsia-600 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/30">
                  <Languages className="size-4" aria-hidden />
                </span>
                <h3 className="font-display text-lg font-semibold">{t.personal.langsTitle}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {t.personal.langs.map((l) => (
                  <li
                    key={l.name}
                    className="flex items-center justify-between gap-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 px-4 py-3 transition-colors hover:bg-pink-500/[0.06]"
                  >
                    <span className="text-sm font-medium">{l.name}</span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-fuchsia-600 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/30">
                  <BookOpen className="size-4" aria-hidden />
                </span>
                <h3 className="font-display text-lg font-semibold">{t.personal.interestsTitle}</h3>
              </div>
              <div className="mt-5 space-y-3">
                {t.personal.interests.map((interest, i) => {
                  const Icon = interestIcons[i] ?? BookOpen;
                  return (
                    <div
                      key={interest.name}
                      className="flex gap-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 px-4 py-4 transition-colors hover:bg-pink-500/[0.06]"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white dark:bg-neutral-800 text-violet-600 dark:text-violet-400 ring-1 ring-neutral-200 dark:ring-neutral-700">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm font-medium">{interest.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                          {interest.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
