import { ANALOGOUS_OFFSETS, VARIATION_STEPS } from '../constants'
import { Palette } from '../types'
import { hexToHsl, hslToHex } from './colorConversion'

function clampLightness(l: number) {
  return Math.max(0, Math.min(100, l))
}

export function lighten(hex: string, amount: number): string {
  const { h, s, l } = hexToHsl(hex)
  return hslToHex({ h, s, l: clampLightness(l + amount) })
}

export function darken(hex: string, amount: number): string {
  const { h, s, l } = hexToHsl(hex)
  return hslToHex({ h, s, l: clampLightness(l - amount) })
}

export function generateLighterShades(hex: string, steps = VARIATION_STEPS): string[] {
  const { h, s, l } = hexToHsl(hex)
  const target = 100
  const step = (target - l) / (steps + 1)
  return Array.from({ length: steps }, (_, i) =>
    hslToHex({ h, s, l: clampLightness(l + step * (i + 1)) }),
  )
}

export function generateDarkerShades(hex: string, steps = VARIATION_STEPS): string[] {
  const { h, s, l } = hexToHsl(hex)
  const target = 0
  const step = (l - target) / (steps + 1)
  return Array.from({ length: steps }, (_, i) =>
    hslToHex({ h, s, l: clampLightness(l - step * (i + 1)) }),
  )
}

export function generateComplementary(hex: string): string {
  const { h, s, l } = hexToHsl(hex)
  return hslToHex({ h: (h + 180) % 360, s, l })
}

export function generateAnalogous(hex: string): string[] {
  const { h, s, l } = hexToHsl(hex)
  return ANALOGOUS_OFFSETS.map((offset) =>
    hslToHex({ h: (h + offset + 360) % 360, s, l }),
  )
}

export function generatePalette(hex: string): Palette {
  return {
    base: hex,
    lighter: generateLighterShades(hex),
    darker: generateDarkerShades(hex),
    analogous: generateAnalogous(hex),
    complementary: generateComplementary(hex),
  }
}
