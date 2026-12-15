/** Soft colours for category badges; red is left out, it means an expense. */
const TONES = [
  'border-transparent bg-azure-100 text-azure-800',
  'border-transparent bg-cyan-100 text-cyan-800',
  'border-transparent bg-accent text-foreground',
  'border-transparent bg-yellow-100 text-foreground',
] as const

/** The same category always gets the same colour, so a list can be read at a glance. */
export const getCategoryTone = (categoryId: string) => {
  let hash = 0

  for (const char of categoryId) hash = (hash * 31 + char.charCodeAt(0)) % 1_000_003

  return TONES[hash % TONES.length]
}
