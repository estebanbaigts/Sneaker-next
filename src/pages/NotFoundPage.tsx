import { Link } from 'react-router';
import { usePageTitle } from '../hooks/usePageTitle';
import { useI18n } from '../i18n/I18nContext';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  const { t, path } = useI18n();
  usePageTitle(t('notFound.title'));

  return (
    <section className={`container ${styles.page}`} aria-labelledby="not-found-title">
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 id="not-found-title" className={styles.title}>
        {t('notFound.title')}
      </h1>
      <p className={styles.body}>{t('notFound.body')}</p>
      <Link to={path('/')} className={styles.link}>
        {t('notFound.cta')}
      </Link>
    </section>
  );
}
