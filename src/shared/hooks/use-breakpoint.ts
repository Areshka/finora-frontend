import { useEffect, useLayoutEffect, useState } from 'react'

// https://github.com/pmndrs/zustand/blob/833f57ed131e94f3ed48627d4cfbf09cb9c7df03/src/react.ts#L20-L23
export const isSSR =
  typeof window === 'undefined' ||
  !window.navigator ||
  /ServerSideRendering|^Deno\//.test(window.navigator.userAgent)

export const isBrowser = !isSSR

export const useIsomorphicEffect = isBrowser ? useLayoutEffect : useEffect

const screens = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const

type TScreens = typeof screens

export const useBreakpoint = (breakpoint: keyof TScreens, defaultValue = false) => {
  const [isMatch, setIsMatch] = useState(() => defaultValue)

  useIsomorphicEffect(() => {
    if (!(isBrowser && 'matchMedia' in window && window.matchMedia)) return undefined

    const value = screens[breakpoint] ?? '999999px'
    const query = window.matchMedia(`(min-width: ${value})`)

    function listener(event: MediaQueryListEvent) {
      setIsMatch(event.matches)
    }

    setIsMatch(query.matches)

    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, [breakpoint, defaultValue])

  return isMatch
}
