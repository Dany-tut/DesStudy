'use client';

import { useI18n } from '@/lib/i18n/client';
import { LOCALES, type Locale } from '@/lib/i18n/config';

/**
 * Compact RU / EN toggle for the public pages. Latin codes on purpose — the
 * labels must read the same whichever language is active. The choice is
 * persisted (cookie) and re-renders server components via I18nProvider.
 * `floating` pins it to the top-right for chrome-less pages (landing, sign-in).
 */
export function LangSwitch({ floating = false, className = '' }: { floating?: boolean; className?: string }) {
  const { locale, setLocale } = useI18n();

  return (
    <div
      role="group"
      aria-label="Language"
      className={`${
        floating ? 'fixed right-4 top-4 z-50 ' : ''
      }inline-flex shrink-0 items-center rounded-lg border border-border bg-surface/90 p-0.5 text-caption font-semibold backdrop-blur-md ${className}`}
    >
      {LOCALES.map((l: Locale) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            onClick={() => !active && setLocale(l)}
            className={`rounded-md px-2.5 py-1 tracking-wide transition-base ${
              active ? 'bg-brand text-on-brand' : 'text-secondary hover:text-primary'
            }`}
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
