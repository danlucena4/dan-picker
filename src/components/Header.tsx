import { Theme } from '../types'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  theme: Theme
  onToggleTheme: () => void
  activeHex: string
}

export function Header({ theme, onToggleTheme, activeHex }: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 mb-6 sm:mb-10 animate-fade-in">
      <div className="flex items-center gap-3 min-w-0">
        <Logo activeHex={activeHex} />
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 truncate">
            Dan Picker
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
            Selecione, extraia e refine cores
          </p>
        </div>
      </div>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </header>
  )
}

function Logo({ activeHex }: { activeHex: string }) {
  return (
    <div className="relative h-11 w-11 sm:h-12 sm:w-12 rounded-2xl shadow-soft-lg overflow-hidden flex-shrink-0 ring-1 ring-white/20">
      <div className="absolute inset-0 bg-grad-brand" />
      {/* Live color swatch in the logo reacts to current picker */}
      <div
        className="absolute inset-0 mix-blend-overlay opacity-60 transition-colors duration-500"
        style={{ backgroundColor: activeHex }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-black/20" />
      <div className="absolute inset-1.5 rounded-xl bg-gradient-to-tr from-white/30 to-transparent pointer-events-none" />
    </div>
  )
}
