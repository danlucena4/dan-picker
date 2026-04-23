import { useClipboard } from '../hooks/useClipboard'
import { ColorValue } from '../types'
import { formatHslString, formatRgbString } from '../utils/colorConversion'
import { Section } from './Section'

interface ColorFormatsCardProps {
  value: ColorValue
}

export function ColorFormatsCard({ value }: ColorFormatsCardProps) {
  const { copied, copy } = useClipboard()

  const rows = [
    { key: 'hex', label: 'HEX', value: value.hex.toUpperCase() },
    { key: 'rgb', label: 'RGB', value: formatRgbString(value.rgb) },
    { key: 'hsl', label: 'HSL', value: formatHslString(value.hsl) },
  ]

  return (
    <Section
      eyebrow="Formatos"
      title="Copie em qualquer padrão"
      description="Clique em uma linha para copiar"
    >
      <div className="space-y-2">
        {rows.map((row) => {
          const isCopied = copied === row.key
          return (
            <button
              key={row.key}
              type="button"
              onClick={() => copy(row.value, row.key)}
              className={`
                group flex items-center justify-between gap-3 w-full
                rounded-xl border px-3.5 py-3 text-left
                transition-all duration-200
                ${
                  isCopied
                    ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 dark:border-emerald-500/40'
                    : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 hover:border-violet-300 dark:hover:border-violet-500/50 hover:bg-white dark:hover:bg-slate-900'
                }
              `}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span
                  className={`
                    text-[10px] font-bold uppercase tracking-wider w-10 text-center rounded-md py-0.5
                    ${
                      isCopied
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-200/60 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }
                  `}
                >
                  {row.label}
                </span>
                <span className="font-mono text-sm text-slate-800 dark:text-slate-100 truncate tabular-nums">
                  {row.value}
                </span>
              </div>
              <span
                className={`
                  flex-shrink-0 inline-flex items-center gap-1 text-xs font-medium
                  transition-all
                  ${
                    isCopied
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100'
                  }
                `}
              >
                {isCopied ? (
                  <>
                    <CheckIcon />
                    Copiado
                  </>
                ) : (
                  <>
                    <CopyIcon />
                    Copiar
                  </>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </Section>
  )
}

function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
