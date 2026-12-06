import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send, ShieldCheck, XCircle } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Reveal';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    const { error } = await supabase
      .from('contact_messages')
      .insert([{ name, email, message }]);

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('success');
    form.reset();
  }

  const f = t.contact.form;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400">
            {t.contact.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t.contact.title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            {t.contact.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal delay={80}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{f.name}</span>
                  <input
                    type="text"
                    name="name"
                    required
                    maxLength={120}
                    placeholder={f.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-fuchsia-500/60 focus:ring-2 focus:ring-fuchsia-500/20"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{f.email}</span>
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={200}
                    placeholder={f.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-fuchsia-500/60 focus:ring-2 focus:ring-fuchsia-500/20"
                  />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{f.message}</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={5000}
                  placeholder={f.messagePlaceholder}
                  className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-fuchsia-500/60 focus:ring-2 focus:ring-fuchsia-500/20"
                />
              </label>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fuchsia-500/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
                    {f.sending}
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden />
                    {f.send}
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-fuchsia-500/10 px-4 py-3 text-sm text-fuchsia-700 dark:text-fuchsia-400">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {f.success}
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
                  <XCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {f.error}
                  <a href="mailto:aaulymojsy@gmail.com" className="underline underline-offset-2">
                    aaulymojsy@gmail.com
                  </a>
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={160}>
            <div className="flex h-full flex-col gap-5">
              <a
                href="mailto:aaulymojsy@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 transition-all hover:-translate-y-0.5 hover:border-pink-500/40 hover:shadow-lg hover:shadow-pink-500/[0.06]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-fuchsia-600 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/30">
                  <Mail className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.contact.orEmailMe}</p>
                  <p className="mt-0.5 text-sm font-semibold transition-colors group-hover:text-pink-600 dark:group-hover:text-pink-400">
                    aaulymojsy@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex-1 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-fuchsia-600 dark:text-fuchsia-400 ring-1 ring-fuchsia-500/30">
                    <ShieldCheck className="size-4" aria-hidden />
                  </span>
                  <h3 className="font-display text-base font-semibold">{t.contact.privacyTitle}</h3>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {t.contact.privacy}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
