import { useCallback, useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

const read = () => window.location.hash.slice(1)

/**
 * The URL hash as state, so open panels can be bookmarked and shared.
 * Setting an empty value clears the hash without jumping the page.
 */
export function useHash() {
  const hash = useSyncExternalStore(subscribe, read, () => '')

  const setHash = useCallback((next: string) => {
    const url = next ? `#${next}` : `${window.location.pathname}${window.location.search}`
    history.pushState(null, '', url)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }, [])

  return [hash, setHash] as const
}
