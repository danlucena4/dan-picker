import { useClipboard } from '../hooks/useClipboard'
import { Button } from './Button'

interface CopyButtonProps {
  value: string
  label?: string
  copyKey?: string
  className?: string
  size?: 'sm' | 'md'
}

export function CopyButton({
  value,
  label = 'Copiar',
  copyKey,
  className = '',
  size = 'sm',
}: CopyButtonProps) {
  const { copied, copy } = useClipboard()
  const key = copyKey ?? value
  const isCopied = copied === key

  return (
    <Button
      size={size}
      variant={isCopied ? 'primary' : 'secondary'}
      onClick={() => copy(value, key)}
      className={className}
      aria-label={label ? `Copiar ${label}` : 'Copiar'}
      iconLeft={isCopied ? <CheckIcon /> : <CopyIcon />}
    >
      {isCopied ? 'Copiado' : label}
    </Button>
  )
}

function CopyIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
