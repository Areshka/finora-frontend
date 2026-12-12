import { StateCreator, StoreApi } from 'zustand/index'

export declare type ComputedState<TState> = (state: TState) => unknown

// The library uses a generalized type which is not recommended to use in code, since it is an external dependency, I rejected this rule in this case. Otherwise I could not narrow it down.
function isFunction(value: unknown): value is (...args: unknown[]) => unknown {
  return typeof value === 'function'
}

export const computed =
  <TState, TComputed>(create: StateCreator<TState>, compute: (state: TState) => TComputed) =>
  (
    set: StoreApi<TState>['setState'],
    get: StoreApi<TState>['getState'],
    store: StoreApi<TState>,
  ): TState & TComputed => {
    const setWithComputed: StoreApi<TState>['setState'] = (update, replace) => {
      if (replace === true) {
        // Handle full state replacement
        const newState = isFunction(update) ? update(get()) : update
        set(newState as TState, true)
      } else {
        // Handle partial state update
        set((state) => {
          const updated = isFunction(update) ? update(state) : update
          return updated as TState
        }, false)
      }

      // Trigger recomputation after state update
      const currentState = get()
      const computedState = compute(currentState)
      set((state) => ({ ...state, ...computedState }) as TState, false)
    }

    store.setState = setWithComputed
    const state = create(setWithComputed, get, store)
    return { ...state, ...compute(state) }
  }
