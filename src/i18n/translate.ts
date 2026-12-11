import { LOCALE_META, type Locale } from './locales';
import type { MessageKey, MessageParams, Messages, Translate } from './types';

type MessageTree = { readonly [key: string]: string | MessageTree };

export function flattenMessages(tree: MessageTree, prefix = '', table = new Map<string, string>()) {
  for (const [key, value] of Object.entries(tree)) {
    const path = `${prefix}${key}`;
    if (typeof value === 'string') table.set(path, value);
    else flattenMessages(value, `${path}.`, table);
  }
  return table;
}

const PLACEHOLDER = /\{(\w+)\}/g;

export function interpolate(template: string, params?: MessageParams): string {
  if (!params) return template;
  return template.replace(PLACEHOLDER, (match, name: string) => {
    const value = params[name];
    return value === undefined ? match : String(value);
  });
}

export function createTranslator(locale: Locale, messages: Messages): Translate {
  const table = flattenMessages(messages);
  const pluralRules = new Intl.PluralRules(LOCALE_META[locale].intl);

  return (key: MessageKey, params?: MessageParams) => {
    let template = table.get(key);
    const count = params?.count;
    if (typeof count === 'number') {
      const form = pluralRules.select(count);
      template = table.get(`${key}_${form}`) ?? table.get(`${key}_other`) ?? template;
    }
    if (template === undefined) {
      if (import.meta.env.DEV) console.warn(`[i18n] Missing message "${key}" for locale "${locale}"`);
      return key;
    }
    return interpolate(template, params);
  };
}
