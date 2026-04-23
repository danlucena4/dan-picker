import { HSL, RGB } from '../types'

const clamp = (n: number, min = 0, max = 255) => Math.max(min, Math.min(max, n))

export function normalizeHex(hex: string): string {
  let v = hex.trim().replace(/^#/, '')
  if (v.length === 3) {
    v = v.split('').map((c) => c + c).join('')
  }
  return '#' + v.toLowerCase()
}

export function isValidHex(hex: string): boolean {
  return /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex.trim())
}

export function hexToRgb(hex: string): RGB {
  const v = normalizeHex(hex).slice(1)
  return {
    r: parseInt(v.slice(0, 2), 16),
    g: parseInt(v.slice(2, 4), 16),
    b: parseInt(v.slice(4, 6), 16),
  }
}

export function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (n: number) =>
    clamp(Math.round(n)).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rN = r / 255
  const gN = g / 255
  const bN = b / 255

  const max = Math.max(rN, gN, bN)
  const min = Math.min(rN, gN, bN)
  const delta = max - min

  let h = 0
  const l = (max + min) / 2
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1))

  if (delta !== 0) {
    if (max === rN) {
      h = ((gN - bN) / delta) % 6
    } else if (max === gN) {
      h = (bN - rN) / delta + 2
    } else {
      h = (rN - gN) / delta + 4
    }
    h *= 60
    if (h < 0) h += 360
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  }
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const sN = s / 100
  const lN = l / 100
  const c = (1 - Math.abs(2 * lN - 1)) * sN
  const hh = (h % 360) / 60
  const x = c * (1 - Math.abs((hh % 2) - 1))
  const m = lN - c / 2

  let rN = 0
  let gN = 0
  let bN = 0

  if (hh >= 0 && hh < 1) [rN, gN, bN] = [c, x, 0]
  else if (hh < 2) [rN, gN, bN] = [x, c, 0]
  else if (hh < 3) [rN, gN, bN] = [0, c, x]
  else if (hh < 4) [rN, gN, bN] = [0, x, c]
  else if (hh < 5) [rN, gN, bN] = [x, 0, c]
  else [rN, gN, bN] = [c, 0, x]

  return {
    r: Math.round((rN + m) * 255),
    g: Math.round((gN + m) * 255),
    b: Math.round((bN + m) * 255),
  }
}

export function hexToHsl(hex: string): HSL {
  return rgbToHsl(hexToRgb(hex))
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl))
}

export function formatRgbString({ r, g, b }: RGB): string {
  return `rgb(${r}, ${g}, ${b})`
}

export function formatHslString({ h, s, l }: HSL): string {
  return `hsl(${h}, ${s}%, ${l}%)`
}
