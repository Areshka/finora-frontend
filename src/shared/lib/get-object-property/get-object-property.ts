import { isOfType } from '@/shared/lib/is-of-type'

export const getObjectProperty = <T>(from: T, selector: string): unknown =>
  selector
    ? selector
        .replace(/\[([^\[\]]*)\]/g, '.$1.')
        .split('.')
        .filter((t) => t !== '')
        .reduce(
          (prev: unknown, cur: string) => (isOfType.object(prev) ? prev[cur] : undefined),
          from,
        )
    : undefined
