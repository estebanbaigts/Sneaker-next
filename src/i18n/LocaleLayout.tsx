import { Navigate, useLocation, useParams } from 'react-router';
import { AppLayout } from '../components/layout/AppLayout';
import { I18nProvider } from './I18nProvider';
import { isLocale } from './locales';
import { switchLocaleInPath } from './paths';
import { detectPreferredLocale } from './preferredLocale';

/**
 * Route element for `/:locale/*`. A path without a valid locale segment
 * (e.g. `/shop`) is redirected to the same path in the preferred locale.
 */
export function LocaleLayout() {
  const { locale } = useParams();
  const { pathname, search, hash } = useLocation();

  if (!isLocale(locale)) {
    const target = switchLocaleInPath(detectPreferredLocale(), pathname, search, hash);
    return <Navigate to={target} replace />;
  }

  return (
    <I18nProvider locale={locale}>
      <AppLayout />
    </I18nProvider>
  );
}
