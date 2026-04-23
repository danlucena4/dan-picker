import { ReactNode } from 'react'
import { useClipboard } from '../hooks/useClipboard'
import { Palette } from '../types'
import { bestTextColor } from '../utils/contrast'
import { downloadJSON, paletteToJSON } from '../utils/download'
import { Button } from './Button'
import { ColorSwatch } from './ColorSwatch'
import { Section } from './Section'

interface PaletteVariationsProps {
  palette: Palette
  onPick: (hex: string) => void
}

export function PaletteVariations({ palette, onPick }: PaletteVariationsProps) {
  const { copied, copy } = useClipboard()

  const allColors = [
    palette.base,
    ...palette.lighter,
    ...palette.darker,
    palette.complementary,
    ...palette.analogous,
  ]

  const copyAll = () => copy(allColors.join('\n'), 'all')
  const handleDownload = () =>
    downloadJSON(paletteToJSON(palette), `dan-picker-${palette.base.slice(1)}.json`)

  return (
    <Section
      eyebrow="Paleta derivada"
      title="Variações geradas automaticamente"
      description="Tons, complementar e análogas a partir da cor principal"
      action={
        <div className="flex gap-2">
          <Button onClick={copyAll}>
            {copied === 'all' ? 'Copiado!' : 'Copiar tudo'}
          </Button>
          <Button variant="primary" onClick={handleDownload} iconLeft={<DownloadIcon />}>
            JSON
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Tonal stops — base + darker + lighter in one continuous strip */}
        <TonalStrip palette={palette} onPick={onPick} />

        {/* Complementary split pair */}
        <div>
          <SectionLabel>Complementar</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            <BigPairTile
              hex={palette.base}
              label="Base"
              onPick={onPick}
            />
            <BigPairTile
              hex={palette.complementary}
              label="Complemento"
              onPick={onPick}
            />
          </div>
        </div>

        {/* Analogous */}
        <div>
          <SectionLabel>Análogas</SectionLabel>
          <div className="grid grid-cols-4 gap-2">
            {palette.analogous.map((color, i) => (
              <ColorSwatch
                key={`${color}-${i}`}
                hex={color}
                size="sm"
                onSelect={onPick}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-2.5">
      <h3 className="text-[10px] uppercase font-bold tracking-[0.12em] text-slate-500 dark:text-slate-400">
        {children}
      </h3>
      <div className="flex-1 h-px bg-slate-200/80 dark:bg-slate-800" />
    </div>
  )
}

function TonalStrip({ palette, onPick }: { palette: Palette; onPick: (hex: string) => void }) {
  // darker (reversed so darkest is on the left) + base + lighter
  const stops = [...[...palette.darker].reverse(), palette.base, ...palette.lighter]
  return (
    <div>
      <SectionLabel>Tons</SectionLabel>
      <div className="grid grid-cols-11 gap-1 overflow-hidden rounded-xl">
        {stops.map((color, i) => {
          const isBase = color === palette.base && i === palette.darker.length
          return (
            <button
              key={`${color}-${i}`}
              type="button"
              onClick={() => onPick(color)}
              className={`
                relative h-12 sm:h-14 transition-all
                hover:z-10 hover:scale-110 hover:rounded-lg hover:shadow-soft-lg
                ${isBase ? 'ring-2 ring-white/70 dark:ring-slate-950 z-10' : ''}
              `}
              style={{ backgroundColor: color, color: bestTextColor(color) }}
              title={color.toUpperCase()}
              aria-label={isBase ? `Base ${color}` : `Tonalidade ${color}`}
            >
              {isBase && (
                <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold uppercase tracking-wider opacity-80">
                  Base
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div className="flex justify-between text-[9px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-600 mt-1.5 px-1">
        <span>Escuros</span>
        <span>Claros</span>
      </div>
    </div>
  )
}

function BigPairTile({
  hex,
  label,
  onPick,
}: {
  hex: string
  label: string
  onPick: (hex: string) => void
}) {
  const textColor = bestTextColor(hex)
  return (
    <button
      type="button"
      onClick={() => onPick(hex)}
      className="group relative h-24 sm:h-28 w-full rounded-xl overflow-hidden border border-slate-200/60 dark:border-slate-800 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-soft-lg active:scale-[0.98]"
      style={{ backgroundColor: hex, color: textColor }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10 pointer-events-none" />
      <div className="relative h-full w-full px-3 py-2.5 flex flex-col justify-between items-start">
        <span className="text-[9px] uppercase tracking-wider font-bold opacity-80">
          {label}
        </span>
        <span className="font-mono text-xs font-semibold opacity-90">
          {hex.toUpperCase()}
        </span>
      </div>
    </button>
  )
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}
