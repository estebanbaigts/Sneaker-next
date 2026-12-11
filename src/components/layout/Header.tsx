import { Link } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import styles from './Header.module.css';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Wordmark } from './Wordmark';

export function Header() {
  const { t, path } = useI18n();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to={path('/')} className={styles.home} aria-label={t('a11y.homeLink')}>
          <Wordmark />
        </Link>
        <div className={styles.actions}>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
