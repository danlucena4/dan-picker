import { useEffect, useState, ChangeEvent } from 'react'
import { ColorValue } from '../types'
import {
  formatHslString,
  formatRgbString,
  isValidHex,
  normalizeHex,
} from '../utils/colorConversion'
import { bestTextColor } from '../utils/contrast'
import { Section } from './Section'

interface ColorPickerPanelProps {
  hex: string
  value: ColorValue
  onChange: (hex: string) => void
}

export function ColorPickerPanel({ hex, value, onChange }: ColorPickerPanelProps) {
  const [hexInput, setHexInput] = useState(hex)
  const [invalid, setInvalid] = useState(false)
  const textColor = bestTextColor(hex)
  const onDark = textColor === '#ffffff'

  useEffect(() => {
    setHexInput(hex)
    setInvalid(false)
  }, [hex])

  const handleNative = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleHexInput = (raw: string) => {
    const withHash = raw.startsWith('#') ? raw : '#' + raw
    setHexInput(withHash)
    if (isValidHex(withHash)) {
      setInvalid(false)
      onChange(normalizeHex(withHash))
    } else {
      setInvalid(true)
    }
  }

  return (
    <Section
      eyebrow="Cor principal"
      title="Escolha, edite e explore"
      description="Use o Picker abaixo ou digite um valor HEX"
    >
      {/* Hero preview (display only) */}
      <div
        className="relative w-full rounded-2xl overflow-hidden shadow-soft-xl"
        style={{ backgroundColor: hex, color: textColor }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/15 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

        <div className="relative px-5 py-8 sm:px-8 sm:py-10 flex flex-col gap-6 min-h-[240px] sm:min-h-[280px]">
          <div className="flex items-center justify-between gap-3">
            <span
              className={`text-[10px] uppercase tracking-[0.15em] font-semibold ${
                onDark ? 'opacity-70' : 'opacity-80'
              }`}
            >
              Preview
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <p className="font-mono font-bold tracking-tight text-4xl sm:text-5xl md:text-6xl leading-none">
              {hex.toUpperCase()}
            </p>
            <div className={`mt-3 space-y-0.5 font-mono text-xs sm:text-sm ${onDark ? 'opacity-80' : 'opacity-90'}`}>
              <p>{formatRgbString(value.rgb)}</p>
              <p>{formatHslString(value.hsl)}</p>
            </div>
          </div>
        </div>

      </div>

      {/* Controls below hero */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-5 gap-3">
        <label className="sm:col-span-2 relative flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5 cursor-pointer hover:border-violet-400 dark:hover:border-violet-500 transition-colors bg-white dark:bg-slate-950/40">
          <div
            className="h-10 w-10 rounded-lg border border-slate-200 dark:border-slate-700 shadow-inner-soft flex-shrink-0"
            style={{ backgroundColor: hex }}
          />
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Picker
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-300">
              Clique para abrir
            </span>
          </div>
          <input
            type="color"
            value={hex}
            onChange={handleNative}
            className="absolute inset-0 opacity-0 cursor-pointer"
            aria-label="Seletor de cor"
          />
        </label>

        <div className="sm:col-span-3">
          <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 ml-1">
            HEX
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-sm pointer-events-none select-none">
              #
            </span>
            <input
              type="text"
              value={hexInput.replace(/^#/, '')}
              onChange={(e) => handleHexInput(e.target.value)}
              placeholder="8b5cf6"
              className={`
                w-full rounded-xl border pl-7 pr-3 py-2.5 font-mono text-sm
                bg-white dark:bg-slate-950/40
                text-slate-900 dark:text-slate-100
                transition-all outline-none
                ${
                  invalid
                    ? 'border-rose-400 focus:border-rose-500 focus:shadow-[0_0_0_4px_rgba(244,63,94,0.15)]'
                    : 'border-slate-200 dark:border-slate-800 focus:border-violet-500 focus:shadow-ring'
                }
              `}
              spellCheck={false}
              maxLength={7}
            />
          </div>
          {invalid && (
            <span className="text-xs text-rose-500 mt-1 ml-1 block animate-fade-in">
              Valor HEX inválido
            </span>
          )}
        </div>
      </div>
    </Section>
  )
}

