import { useI18n } from '../../i18n/I18nContext';
import styles from './Footer.module.css';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Wordmark } from './Wordmark';

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Wordmark size="large" />
          <p className={styles.tagline}>{t('footer.tagline')}</p>
        </div>
        <p className={styles.notice}>{t('footer.demoNotice')}</p>
        <div className={styles.bottom}>
          <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
          <LanguageSwitcher tone="light" />
        </div>
      </div>
    </footer>
  );
}
