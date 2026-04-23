export interface RGB {
  r: number
  g: number
  b: number
}

export interface HSL {
  h: number
  s: number
  l: number
}

export type ColorFormat = 'hex' | 'rgb' | 'hsl'

export interface ColorValue {
  hex: string
  rgb: RGB
  hsl: HSL
}

export interface Palette {
  base: string
  lighter: string[]
  darker: string[]
  analogous: string[]
  complementary: string
}

export type Theme = 'light' | 'dark'
