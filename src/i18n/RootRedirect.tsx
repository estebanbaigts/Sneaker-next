import { Navigate, useLocation } from 'react-router';
import { switchLocaleInPath } from './paths';
import { detectPreferredLocale } from './preferredLocale';

/** `/` → `/en` or `/fr`, from the saved choice, then the browser languages. */
export function RootRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={switchLocaleInPath(detectPreferredLocale(), '/', search, hash)} replace />;
}
