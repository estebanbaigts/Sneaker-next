import { useI18n } from '../../i18n/I18nContext';
import styles from './SkipLink.module.css';

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a className={styles.skipLink} href="#main">
      {t('a11y.skipToContent')}
    </a>
  );
}
