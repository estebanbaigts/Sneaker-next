import { usePageTitle } from '../hooks/usePageTitle';
import { useI18n } from '../i18n/I18nContext';
import styles from './HomePage.module.css';

export function HomePage() {
  const { t } = useI18n();
  usePageTitle();

  return (
    <section className={`container ${styles.intro}`} aria-labelledby="home-title">
      <p className={styles.eyebrow}>{t('home.eyebrow')}</p>
      <h1 id="home-title" className={styles.title}>
        {t('home.title')}
      </h1>
      <p className={styles.lead}>{t('home.intro')}</p>
    </section>
  );
}
