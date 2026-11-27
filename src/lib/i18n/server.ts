/**
 * Server-side locale access. Server components read the explicit choice from the locale
 * cookie, falling back to Accept-Language detection (ru/uk/be/kk → ru, else en). Import only from server components / route handlers.
 */

import { cookies, headers } from 'next/headers';
import { LOCALE_COOKIE, type Locale, isLocale, localeFromAcceptLanguage } from './config';
import { createTranslator, type Translator } from './translator';

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  // An explicit choice (cookie) always wins; otherwise detect from the
  // browser's Accept-Language so the very first paint is already correct.
  if (isLocale(value)) return value;
  return localeFromAcceptLanguage((await headers()).get('accept-language'));
}

/** Translator for the current request's locale. */
export async function getT(): Promise<Translator> {
  return createTranslator(await getLocale());
}
