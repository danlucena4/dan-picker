import { RGB } from '../types'
import { hexToRgb } from './colorConversion'

function channelLuminance(value: number): number {
  const v = value / 255
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
}

export function relativeLuminance({ r, g, b }: RGB): number {
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  )
}

export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(hexToRgb(a))
  const lb = relativeLuminance(hexToRgb(b))
  const [lighter, darker] = la > lb ? [la, lb] : [lb, la]
  return (lighter + 0.05) / (darker + 0.05)
}

export interface ContrastReport {
  whiteRatio: number
  blackRatio: number
  bestOn: 'white' | 'black'
  wcagAA: boolean
  wcagAAA: boolean
}

export function analyzeContrast(hex: string): ContrastReport {
  const whiteRatio = contrastRatio(hex, '#ffffff')
  const blackRatio = contrastRatio(hex, '#000000')
  const bestOn = whiteRatio > blackRatio ? 'white' : 'black'
  const bestRatio = Math.max(whiteRatio, blackRatio)
  return {
    whiteRatio,
    blackRatio,
    bestOn,
    wcagAA: bestRatio >= 4.5,
    wcagAAA: bestRatio >= 7,
  }
}

export function bestTextColor(hex: string): '#ffffff' | '#000000' {
  return analyzeContrast(hex).bestOn === 'white' ? '#ffffff' : '#000000'
}
