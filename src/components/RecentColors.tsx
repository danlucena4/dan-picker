import { Button } from './Button'
import { ColorSwatch } from './ColorSwatch'
import { Section } from './Section'

interface RecentColorsProps {
  colors: string[]
  onPick: (hex: string) => void
  onClear: () => void
}

export function RecentColors({ colors, onPick, onClear }: RecentColorsProps) {
  return (
    <Section
      eyebrow="Histórico"
      title="Suas cores recentes"
      description={colors.length > 0 ? `${colors.length} cor${colors.length !== 1 ? 'es' : ''} salvas localmente` : undefined}
      action={
        colors.length > 0 && (
          <Button variant="ghost" onClick={onClear}>
            Limpar
          </Button>
        )
      }
    >
      {colors.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-6 px-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
          <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800/60 flex items-center justify-center mb-2">
            <HistoryIcon />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
            Nenhuma cor ainda
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">
            Escolha uma cor e ela aparece aqui
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-6 sm:grid-cols-8 gap-2">
          {colors.map((color, i) => (
            <ColorSwatch
              key={`${color}-${i}`}
              hex={color}
              size="xs"
              onSelect={onPick}
            />
          ))}
        </div>
      )}
    </Section>
  )
}

function HistoryIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
      <path d="M3 3v5h5" />
      <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" />
      <path d="M12 7v5l4 2" />
    </svg>
  )
}
