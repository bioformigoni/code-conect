import { useEffect } from 'react'

/** Sets the browser tab title to describe the current page (WCAG 2.4.2). */
export function useDocumentTitle(page: string) {
  useEffect(() => {
    document.title = `${page} | code connect`
  }, [page])
}
