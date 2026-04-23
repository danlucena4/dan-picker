import { analyzeContrast } from '../utils/contrast'
import { Section } from './Section'

interface ContrastPreviewProps {
  hex: string
}

export function ContrastPreview({ hex }: ContrastPreviewProps) {
  const { whiteRatio, blackRatio, bestOn } = analyzeContrast(hex)

  return (
    <Section
      eyebrow="Acessibilidade"
      title="Contraste e legibilidade"
      description="Como a cor se comporta com texto claro e escuro"
    >
      <div className="grid grid-cols-2 gap-3">
        <PreviewTile
          bg={hex}
          color="#ffffff"
          ratio={whiteRatio}
          highlighted={bestOn === 'white'}
          label="Texto branco"
        />
        <PreviewTile
          bg={hex}
          color="#000000"
          ratio={blackRatio}
          highlighted={bestOn === 'black'}
          label="Texto preto"
        />
      </div>
    </Section>
  )
}

function PreviewTile({
  bg,
  color,
  ratio,
  highlighted,
  label,
}: {
  bg: string
  color: string
  ratio: number
  highlighted: boolean
  label: string
}) {
  return (
    <div
      className={`
        relative rounded-xl px-4 py-4 overflow-hidden
        border transition-all
        ${
          highlighted
            ? 'border-emerald-400/80 shadow-ring'
            : 'border-slate-200/80 dark:border-slate-800 opacity-80'
        }
      `}
      style={{ backgroundColor: bg, color }}
    >
      {highlighted && (
        <span className="absolute top-1.5 right-1.5 text-[8px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500 text-white uppercase shadow-sm">
          Melhor
        </span>
      )}
      <p className="text-[9px] opacity-70 mb-0.5 font-semibold uppercase tracking-[0.12em]">
        {label}
      </p>
      <p className="text-lg font-bold leading-tight">Aa</p>
      <p className="text-xs font-mono opacity-90 mt-2 tabular-nums">
        {ratio.toFixed(2)}:1
      </p>
    </div>
  )
}

