import { Link, useLocation } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import { LOCALE_META, LOCALES } from '../../i18n/locales';
import { switchLocaleInPath } from '../../i18n/paths';
import styles from './LanguageSwitcher.module.css';

interface LanguageSwitcherProps {
  tone?: 'dark' | 'light';
}

/** Keeps the current page, query string and hash when switching language. */
export function LanguageSwitcher({ tone = 'dark' }: LanguageSwitcherProps) {
  const { locale, t } = useI18n();
  const { pathname, search, hash } = useLocation();

  return (
    <nav aria-label={t('a11y.language')} className={`${styles.switcher} ${tone === 'light' ? styles.light : ''}`}>
      <ul role="list" className={styles.list}>
        {LOCALES.map((code) => {
          const current = code === locale;
          return (
            <li key={code}>
              <Link
                to={switchLocaleInPath(code, pathname, search, hash)}
                lang={code}
                hrefLang={code}
                aria-current={current ? 'true' : undefined}
                className={styles.link}
                preventScrollReset
              >
                {code.toUpperCase()}
                <span className="visually-hidden"> — {LOCALE_META[code].label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
