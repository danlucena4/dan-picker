import { useCallback, useState } from 'react'

export function useClipboard(resetDelay = 1500) {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = useCallback(
    async (text: string, key?: string) => {
      try {
        await navigator.clipboard.writeText(text)
        setCopied(key ?? text)
        window.setTimeout(() => setCopied(null), resetDelay)
        return true
      } catch {
        return false
      }
    },
    [resetDelay],
  )

  return { copied, copy }
}
