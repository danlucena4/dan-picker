import { bestTextColor } from '../utils/contrast'

interface ColorSwatchProps {
  hex: string
  label?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  onSelect?: (hex: string) => void
  showHex?: boolean
  showLabelAlways?: boolean
}

const sizeClasses: Record<NonNullable<ColorSwatchProps['size']>, string> = {
  xs: 'h-10',
  sm: 'h-14',
  md: 'h-20',
  lg: 'h-28',
}

export function ColorSwatch({
  hex,
  label,
  size = 'sm',
  onSelect,
  showHex = true,
  showLabelAlways = false,
}: ColorSwatchProps) {
  const textColor = bestTextColor(hex)
  const onDark = textColor === '#ffffff'
  const interactive = Boolean(onSelect)

  return (
    <button
      type="button"
      onClick={() => onSelect?.(hex)}
      disabled={!interactive}
      className={`
        group relative w-full overflow-hidden rounded-xl
        border border-slate-200/60 dark:border-slate-800/70
        shadow-soft transition-all duration-200
        ${sizeClasses[size]}
        ${
          interactive
            ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-soft-lg hover:border-slate-300 dark:hover:border-slate-600 active:scale-[0.98]'
            : 'cursor-default'
        }
      `}
      style={{ backgroundColor: hex, color: textColor }}
      aria-label={label ?? `Cor ${hex}`}
      title={`${hex.toUpperCase()}${label ? ` — ${label}` : ''}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10 pointer-events-none" />

      {label && (
        <span
          className={`
            absolute top-1.5 left-2 text-[9px] uppercase tracking-wider font-bold
            ${onDark ? 'opacity-80' : 'opacity-70'}
            ${showLabelAlways ? '' : 'opacity-0 group-hover:opacity-80'}
          `}
        >
          {label}
        </span>
      )}

      {showHex && (
        <span
          className={`
            absolute inset-x-0 bottom-0 px-2 py-1 text-[10px] font-mono font-semibold text-center
            tracking-wide
            opacity-0 group-hover:opacity-100 transition-opacity
            backdrop-blur-md
            ${onDark ? 'bg-black/30 text-white' : 'bg-white/50 text-black'}
          `}
        >
          {hex.toUpperCase()}
        </span>
      )}
    </button>
  )
}
