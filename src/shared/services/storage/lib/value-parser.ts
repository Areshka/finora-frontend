import { isOfType } from '@/shared/lib/is-of-type'

// Parse value with type detection
export const parseValue = <T>(value: string): T => {
  try {
    // Try to parse as JSON first
    return JSON.parse(value) as T
  } catch {
    // If not JSON, try as number
    const numPatt = /^\d+$/
    if (numPatt.test(value)) {
      return parseFloat(value) as T
    }
    // Return as string
    return value as T
  }
}

// Stringify value
export const stringifyValue = (value: unknown): string => {
  if (isOfType.object(value) || isOfType.array(value)) {
    return JSON.stringify(value)
  }
  return String(value)
}
