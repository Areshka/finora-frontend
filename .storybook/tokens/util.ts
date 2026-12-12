export const hslToHex = (h: number, s: number, l: number) => {
  l /= 100
  const a = (s * Math.min(l, 1 - l)) / 100
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0') // convert to Hex and prefix "0" if needed
  }
  return `#${f(0)}${f(8)}${f(4)}`
}
export const hexToHSL = (hex: string) => {
  if (hex === '#fff' || hex === '#ffffff') {
    return 'hsl(0, 0%, 100%)'
  }
  if (hex === '#000' || hex === '#000000') {
    return 'hsl(0, 0%, 0%)'
  }
  const r = parseInt(hex.substring(1, 3), 16) / 255
  const g = parseInt(hex.substring(3, 5), 16) / 255
  const b = parseInt(hex.substring(5, 7), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = (max + min) / 2
  let s = (max + min) / 2
  let l = (max + min) / 2

  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
    }

    h /= 6
  }

  s = s * 100
  s = Math.round(s)
  l = l * 100
  l = Math.round(l)
  h = Math.round(360 * h)

  return `hsl(${h}, ${s}%, ${l}%)`
}

// Parse OKLCH string
export function parseOklch(oklchStr: string): { l: number; c: number; h: number } | null {
  // Support both formats: oklch(0.984 0.003 247.858) and oklch(98.4% 0.003 247.858)
  const match = /oklch\(([^\s]+)%?\s+([^\s]+)\s+([^)]+)\)/.exec(oklchStr)
  if (match) {
    let l = parseFloat(match[1] ?? '')
    // If value is > 1, it's a percentage
    if (l > 1) {
      l = l / 100
    }
    return {
      l,
      c: parseFloat(match[2] ?? ''),
      h: parseFloat(match[3] ?? ''),
    }
  }
  return null
}

// OKLCH to RGB conversion with proper gamma correction
export function oklchToRgb(l: number, c: number, h: number): [number, number, number] {
  // Convert OKLCH to OKLab
  const hRad = (h * Math.PI) / 180
  const a = c * Math.cos(hRad)
  const b1 = c * Math.sin(hRad)

  // Convert OKLab to linear RGB using the correct transformation matrix
  const lPrime = l + 0.3963377774 * a + 0.2158037573 * b1
  const mPrime = l - 0.1055613458 * a - 0.0638541728 * b1
  const sPrime = l - 0.0894841775 * a - 1.291485548 * b1

  // Apply non-linear transformation (cube)
  const l_ = lPrime * lPrime * lPrime
  const m_ = mPrime * mPrime * mPrime
  const s_ = sPrime * sPrime * sPrime

  // Convert to linear RGB
  let r = 4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_
  let g = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_
  let b = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_

  // Apply sRGB gamma correction
  const toSRGB = (val: number): number => {
    if (val <= 0.0031308) {
      return 12.92 * val
    }
    return 1.055 * Math.pow(val, 1 / 2.4) - 0.055
  }

  r = toSRGB(r)
  g = toSRGB(g)
  b = toSRGB(b)

  // Clamp values to 0-1 range
  r = Math.max(0, Math.min(1, r))
  g = Math.max(0, Math.min(1, g))
  b = Math.max(0, Math.min(1, b))

  // Convert to 0-255 range
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)]
}

// OKLCH to Hex
export function oklchToHex(oklchStr: string): string {
  const parsed = parseOklch(oklchStr)
  if (!parsed) return 'Invalid OKLCH'

  const { l, c, h } = parsed
  const [r, g, b] = oklchToRgb(l, c, h)

  const rHex = r.toString(16).padStart(2, '0')
  const gHex = g.toString(16).padStart(2, '0')
  const bHex = b.toString(16).padStart(2, '0')

  return `#${rHex}${gHex}${bHex}`
}

// OKLCH to HSL
export function oklchToHsl(oklchStr: string): string {
  const parsed = parseOklch(oklchStr)
  if (!parsed) return 'Invalid OKLCH'

  const { l, c, h } = parsed
  const [r, g, b] = oklchToRgb(l, c, h)

  // Convert RGB to HSL
  const r1 = r / 255
  const g1 = g / 255
  const b1 = b / 255

  const max = Math.max(r1, g1, b1)
  const min = Math.min(r1, g1, b1)
  let h1 = 0,
    s1 = 0,
    l1 = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s1 = l1 > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case r1:
        h1 = (g1 - b1) / d + (g1 < b1 ? 6 : 0)
        break
      case g1:
        h1 = (b1 - r1) / d + 2
        break
      case b1:
        h1 = (r1 - g1) / d + 4
        break
    }

    h1 = Math.round(h1 * 60)
  }

  s1 = Math.round(s1 * 100)
  l1 = Math.round(l1 * 100)

  return `hsl(${h1}, ${s1}%, ${l1}%)`
}
