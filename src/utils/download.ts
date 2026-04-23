import { Palette } from '../types'

export function downloadJSON(data: unknown, filename: string): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function paletteToJSON(palette: Palette) {
  return {
    base: palette.base,
    shades: {
      lighter: palette.lighter,
      darker: palette.darker,
    },
    complementary: palette.complementary,
    analogous: palette.analogous,
    exportedAt: new Date().toISOString(),
  }
}
