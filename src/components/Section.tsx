import { ReactNode } from 'react'

interface SectionProps {
  title: string
  description?: string
  action?: ReactNode
  eyebrow?: string
  children: ReactNode
  className?: string
  padding?: 'normal' | 'tight'
}

export function Section({
  title,
  description,
  action,
  eyebrow,
  children,
  className = '',
  padding = 'normal',
}: SectionProps) {
  return (
    <section
      className={`
        relative rounded-2xl
        bg-white/90 dark:bg-[#1b1324]/75
        backdrop-blur-xl
        border border-slate-200/70 dark:border-white/[0.06]
        shadow-soft
        ${padding === 'tight' ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}
        animate-slide-up
        ${className}
      `}
    >
      <header className="flex items-start justify-between gap-3 mb-5">
        <div className="min-w-0">
          {eyebrow && (
            <p className="text-[10px] uppercase tracking-[0.12em] font-semibold text-violet-500 dark:text-violet-400 mb-1">
              {eyebrow}
            </p>
          )}
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-tight">
            {title}
          </h2>
          {description && (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </header>
      {children}
    </section>
  )
}
