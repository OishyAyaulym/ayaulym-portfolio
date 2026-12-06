import { Briefcase, GraduationCap } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Reveal';

export function EducationExperience() {
  const { t } = useLang();

  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400">
            {t.education.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t.education.title}</h2>
        </Reveal>

        <div className="mt-12 space-y-10">
          {[t.education.edu, t.education.exp].map((groupLabel, groupIndex) => {
            const items = t.education.items.filter(
              (i) => i.tag === (groupIndex === 0 ? 'education' : 'experience')
            );
            const Icon = groupIndex === 0 ? GraduationCap : Briefcase;
            return (
              <div key={groupLabel}>
                <Reveal>
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-fuchsia-600 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/30">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{groupLabel}</h3>
                  </div>
                </Reveal>

                <div className="mt-5 space-y-4">
                  {items.map((item, i) => (
                    <Reveal key={item.role} delay={i * 70}>
                      <article className="group relative rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 sm:p-6 transition-all hover:-translate-y-0.5 hover:border-pink-500/35 hover:shadow-lg hover:shadow-pink-500/[0.06]">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-[15px]">{item.org}</h4>
                          <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">{item.period}</span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-400">{item.role}</p>
                        <ul className="mt-3 space-y-1.5">
                          {item.points.map((point) => (
                            <li key={point} className="flex gap-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                              <span className="mt-[7px] size-1 shrink-0 rounded-full bg-pink-500/70" aria-hidden />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
