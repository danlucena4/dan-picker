import { useCallback, useMemo, useState } from 'react'
import { INITIAL_COLOR } from '../constants'
import { ColorValue } from '../types'
import {
  formatHslString,
  formatRgbString,
  hexToHsl,
  hexToRgb,
  isValidHex,
  normalizeHex,
} from '../utils/colorConversion'
import { generatePalette } from '../utils/colorVariations'

export function useColor(initial: string = INITIAL_COLOR) {
  const [hex, setHex] = useState<string>(normalizeHex(initial))

  const setColor = useCallback((value: string) => {
    if (!isValidHex(value)) return
    setHex(normalizeHex(value))
  }, [])

  const value: ColorValue = useMemo(
    () => ({
      hex,
      rgb: hexToRgb(hex),
      hsl: hexToHsl(hex),
    }),
    [hex],
  )

  const strings = useMemo(
    () => ({
      hex: value.hex,
      rgb: formatRgbString(value.rgb),
      hsl: formatHslString(value.hsl),
    }),
    [value],
  )

  const palette = useMemo(() => generatePalette(hex), [hex])

  return { hex, value, strings, palette, setColor }
}
