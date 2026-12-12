import { useEffect, useRef } from 'react'

export const useEffectOnUpdate = <
  TEffect extends (() => void) | (() => () => void),
  TDeps extends any[] = [],
>(
  effect: TEffect,
  deps: TDeps,
) => {
  const isFirstRun = useRef(true)

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false
      return
    }

    if (effect) return effect()
  }, deps)
}
