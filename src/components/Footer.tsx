import { Github, Linkedin, Mail } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800/70 py-10">
      <div className="container-site flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-sm font-medium">{t.footer.built}</p>
          <p className="mt-1 text-xs text-neutral-400 dark:text-neutral-500">
            {t.footer.rights.replace('{year}', String(year))}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[
            { href: 'https://github.com/OishyAyaulym', label: 'GitHub', icon: Github },
            { href: 'https://www.linkedin.com/in/ayaulym-oishy-1828ab356/', label: 'LinkedIn', icon: Linkedin },
            { href: 'mailto:aaulymojsy@gmail.com', label: 'Email', icon: Mail },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.label === 'Email' ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={s.label}
              className="grid size-9 place-items-center rounded-lg text-neutral-400 transition-colors hover:text-fuchsia-500"
            >
              <s.icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
