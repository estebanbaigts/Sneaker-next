import { useI18n } from '../i18n/I18nContext';
import { useDocumentTitle } from './useDocumentTitle';

/** Localized "<page> — SNEAKER NEXT" title. Without a page name, uses the home title. */
export function usePageTitle(page?: string) {
  const { t } = useI18n();
  useDocumentTitle(page ? t('meta.titleTemplate', { page }) : t('meta.homeTitle'));
}
