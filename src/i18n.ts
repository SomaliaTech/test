import { getRequestConfig } from 'next-intl/server';

export const locales = ['so', 'en'] as const;
export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !locales.includes(locale as Locale)) {
    locale = 'so';
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
