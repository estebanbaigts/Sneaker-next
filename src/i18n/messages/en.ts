/**
 * English messages: the reference dictionary.
 * Every other locale is type-checked against this shape (see ../types.ts).
 * Plural forms use the `_one` / `_other` suffixes and are selected with Intl.PluralRules.
 */
export const en = {
  meta: {
    siteName: 'SNEAKER NEXT',
    titleTemplate: '{page} — SNEAKER NEXT',
    homeTitle: 'SNEAKER NEXT — Sneakers built around their materials',
    description:
      'SNEAKER NEXT designs sneakers around their materials: suede, leather and rubber, shown in 3D before you choose your size.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    homeLink: 'SNEAKER NEXT, home',
    language: 'Language',
    currentLanguage: 'Current language: {language}',
  },
  footer: {
    tagline: 'Sneakers built around their materials.',
    demoNotice:
      'SNEAKER NEXT is a fictional brand. This store is a demonstration: no order is processed and no payment is taken.',
    rights: '© {year} SNEAKER NEXT. Demonstration project.',
  },
  home: {
    eyebrow: 'Collection 01',
    title: 'Sneakers built around their materials',
    intro:
      'Suede, perforated leather, natural rubber. Every pair is presented in 3D so you can look at it from every angle before choosing your size.',
  },
  notFound: {
    title: 'Page not found',
    body: 'The page you are looking for does not exist or has moved.',
    cta: 'Back to home',
  },
} as const;
