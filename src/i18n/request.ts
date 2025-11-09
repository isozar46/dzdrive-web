import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  // Ensure we have a valid locale
  const requested = await requestLocale;
  
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    // Load common translations (fallback for missing page-specific translations)
    messages: (await import(`../../messages/${locale}/${locale}.json`)).default,
  };
});
