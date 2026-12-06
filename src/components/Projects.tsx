import { ExternalLink, FolderGit2 } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Reveal';

const pillStyles = [
  'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25 hover:shadow-[0_0_14px_rgba(139,92,246,0.4)]',
  'bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-500/25 hover:shadow-[0_0_14px_rgba(236,72,153,0.4)]',
  'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25 hover:shadow-[0_0_14px_rgba(14,165,233,0.4)]',
  'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25 hover:shadow-[0_0_14px_rgba(16,185,129,0.4)]',
];

export function Projects() {
  const { t } = useLang();

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-400">
            {t.projects.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t.projects.title}</h2>
          <p className="mt-3 max-w-xl text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
            {t.projects.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.projects.items.map((project, i) => (
            <Reveal key={project.name} delay={i * 90} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-pink-500/40 hover:shadow-xl hover:shadow-pink-500/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-fuchsia-600 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/30 transition-transform duration-300 group-hover:scale-110">
                    <FolderGit2 className="size-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{project.name}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {project.description}
                </p>

                <div className="mt-5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    {t.projects.techStack}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={tech}
                        className={`rounded-full border px-2.5 py-1 font-mono text-[11px] transition-all duration-300 hover:-translate-y-0.5 ${pillStyles[idx % pillStyles.length]}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-neutral-100 dark:border-neutral-800/70 pt-4">
                  <a
                    href="https://github.com/OishyAyaulym"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400 transition-colors hover:text-pink-600 dark:hover:text-pink-400"
                  >
                    {t.projects.github}
                  </a>
                  <span className="size-1 rounded-full bg-neutral-200 dark:bg-neutral-700" aria-hidden />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-400 dark:text-neutral-600 cursor-default">
                    {t.projects.demo}
                    <ExternalLink className="size-3" aria-hidden />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
