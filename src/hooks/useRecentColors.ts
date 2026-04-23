import { useCallback, useEffect, useState } from 'react'
import { MAX_RECENT_COLORS, STORAGE_KEYS } from '../constants'
import { normalizeHex } from '../utils/colorConversion'

function readStorage(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.recentColors)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : []
  } catch {
    return []
  }
}

export function useRecentColors() {
  const [recent, setRecent] = useState<string[]>(() => readStorage())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.recentColors, JSON.stringify(recent))
    } catch {
      // ignore quota errors
    }
  }, [recent])

  const add = useCallback((hex: string) => {
    const color = normalizeHex(hex)
    setRecent((prev) => {
      const filtered = prev.filter((c) => c.toLowerCase() !== color.toLowerCase())
      return [color, ...filtered].slice(0, MAX_RECENT_COLORS)
    })
  }, [])

  const clear = useCallback(() => setRecent([]), [])

  return { recent, add, clear }
}
