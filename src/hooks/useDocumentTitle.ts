import { useEffect } from 'react';

/** Sets the document title while the calling page is mounted. */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
