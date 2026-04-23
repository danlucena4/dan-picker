import { useCallback, useEffect } from 'react'
import { ColorFormatsCard } from './components/ColorFormatsCard'
import { ColorPickerPanel } from './components/ColorPickerPanel'
import { ContrastPreview } from './components/ContrastPreview'
import { Header } from './components/Header'
import { ImageColorPicker } from './components/ImageColorPicker'
import { PaletteVariations } from './components/PaletteVariations'
import { RecentColors } from './components/RecentColors'
import { useColor } from './hooks/useColor'
import { useRecentColors } from './hooks/useRecentColors'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { hex, value, palette, setColor } = useColor()
  const { recent, add, clear } = useRecentColors()
  const { theme, toggle } = useTheme()

  useEffect(() => {
    add(hex)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pick = useCallback(
    (next: string) => {
      setColor(next)
      add(next)
    },
    [setColor, add],
  )

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100">
      {/* Ambient background glows that subtly track the current color */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 transition-colors duration-700"
        style={{
          background: `radial-gradient(800px 400px at 85% -5%, ${hex}18, transparent 60%), radial-gradient(700px 400px at -5% 105%, ${hex}12, transparent 60%)`,
        }}
      />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10">
        <Header theme={theme} onToggleTheme={toggle} activeHex={hex} />

        <main className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          <div className="lg:col-span-3 space-y-4 sm:space-y-5 lg:space-y-6">
            <ColorPickerPanel hex={hex} value={value} onChange={pick} />
            <PaletteVariations palette={palette} onPick={pick} />
            <ImageColorPicker onPick={pick} />
          </div>

          <div className="lg:col-span-2 space-y-4 sm:space-y-5 lg:space-y-6 lg:sticky lg:top-6 self-start">
            <ColorFormatsCard value={value} />
            <ContrastPreview hex={hex} />
            <RecentColors colors={recent} onPick={pick} onClear={clear} />
          </div>
        </main>

        <footer className="mt-10 sm:mt-14 pt-6 border-t border-slate-200/60 dark:border-slate-800/60 text-center text-xs text-slate-400 dark:text-slate-600">
          <p>Ache as cores que você quiser aqui, foi feito com carinho pra vocês. — Dan</p>
        </footer>
      </div>
    </div>
  )
}
