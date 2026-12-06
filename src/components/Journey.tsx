import { Target } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Reveal';

export function Journey() {
  const { t } = useLang();

  return (
    <section id="journey" className="py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400">
            {t.journey.kicker}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.journey.title}
          </h2>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute left-[15px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-fuchsia-500/25 dark:via-fuchsia-500/10 to-transparent sm:-translate-x-px"
          />

          <div className="space-y-10">
            {t.journey.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div
                  className={`relative flex gap-6 sm:items-center ${
                    i % 2 === 1 ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  <div className="relative z-10 hidden sm:block sm:w-1/2" />
                  <span
                    aria-hidden
                    className="absolute left-0 sm:left-1/2 top-1 grid size-8 -translate-x-0.5 sm:-translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-md shadow-fuchsia-500/30 ring-4 ring-white dark:ring-neutral-950"
                  >
                    <Target className="size-3.5" />
                  </span>

                  <div
                    className={`ml-12 sm:ml-0 sm:w-[calc(50%-2.5rem)] rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 transition-all hover:border-pink-500/35 hover:shadow-lg hover:shadow-pink-500/[0.06] ${
                      i % 2 === 1 ? 'sm:mr-12' : 'sm:ml-12'
                    }`}
                  >
                    <span className="inline-block rounded-full bg-pink-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-pink-700 dark:text-pink-400">
                      {item.when}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
