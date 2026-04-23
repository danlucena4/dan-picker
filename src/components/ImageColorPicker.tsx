import {
  ChangeEvent,
  DragEvent,
  MouseEvent,
  PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { rgbToHex } from '../utils/colorConversion'
import { bestTextColor } from '../utils/contrast'
import { extractDominantColors } from '../utils/dominantColors'
import { Button } from './Button'
import { ColorSwatch } from './ColorSwatch'
import { Section } from './Section'

interface ImageColorPickerProps {
  onPick: (hex: string) => void
}

interface CanvasSize {
  width: number
  height: number
}

interface HoverState {
  x: number
  y: number
  cx: number
  cy: number
  color: string
}

const LOUPE_SIZE = 128
const LOUPE_ZOOM = 10

export function ImageColorPicker({ onPick }: ImageColorPickerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [canvasDataUrl, setCanvasDataUrl] = useState<string | null>(null)
  const [canvasSize, setCanvasSize] = useState<CanvasSize>({ width: 0, height: 0 })
  const [hover, setHover] = useState<HoverState | null>(null)
  const [dominant, setDominant] = useState<string[]>([])
  const [dragging, setDragging] = useState(false)
  const [finePointer, setFinePointer] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setFinePointer(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])

  const loadImage = useCallback((src: string) => {
    setImageSrc(src)
    setHover(null)
    setCanvasDataUrl(null)
  }, [])

  useEffect(() => {
    if (!imageSrc) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const maxWidth = 1000
      const scale = Math.min(1, maxWidth / img.naturalWidth)
      canvas.width = img.naturalWidth * scale
      canvas.height = img.naturalHeight * scale
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      setCanvasSize({ width: canvas.width, height: canvas.height })

      try {
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
        setDominant(extractDominantColors(data, 6))
      } catch {
        setDominant([])
      }

      try {
        setCanvasDataUrl(canvas.toDataURL())
      } catch {
        setCanvasDataUrl(null)
      }
    }
    img.src = imageSrc
  }, [imageSrc])

  const handleFile = (file: File | null | undefined) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') loadImage(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0])
    e.target.value = ''
  }

  const readColorAt = (clientX: number, clientY: number): HoverState | null => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    const cx = Math.floor((clientX - rect.left) * scaleX)
    const cy = Math.floor((clientY - rect.top) * scaleY)
    if (cx < 0 || cy < 0 || cx >= canvas.width || cy >= canvas.height) return null
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    const pixel = ctx.getImageData(cx, cy, 1, 1).data
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
      cx,
      cy,
      color: rgbToHex({ r: pixel[0], g: pixel[1], b: pixel[2] }),
    }
  }

  const handleMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    const next = readColorAt(e.clientX, e.clientY)
    if (next) setHover(next)
  }

  const handleClick = (e: MouseEvent<HTMLCanvasElement>) => {
    const next = readColorAt(e.clientX, e.clientY)
    if (next) onPick(next.color)
  }

  // Touch: finger drag selects preview, release picks
  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'touch') {
      const next = readColorAt(e.clientX, e.clientY)
      if (next) setHover(next)
    }
  }

  const onDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files?.[0])
  }

  const onDragOver = (e: DragEvent<HTMLElement>) => {
    e.preventDefault()
    setDragging(true)
  }

  const onDragLeave = () => setDragging(false)

  const clearImage = () => {
    setImageSrc(null)
    setHover(null)
    setDominant([])
    setCanvasDataUrl(null)
  }

  return (
    <Section
      eyebrow="Captura por imagem"
      title="Extraia cores de qualquer foto"
      description="Arraste uma imagem ou clique em qualquer ponto dela"
      action={
        imageSrc && (
          <Button onClick={clearImage} iconLeft={<SwapIcon />}>
            Trocar
          </Button>
        )
      }
    >
      {!imageSrc ? (
        <Dropzone dragging={dragging} onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop} onFileChange={onFileChange} />
      ) : (
        <div className="space-y-4">
          <div
            ref={containerRef}
            className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-checkerboard bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] dark:bg-slate-950 shadow-inner-soft"
          >
            <canvas
              ref={canvasRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHover(null)}
              onClick={handleClick}
              onPointerMove={handlePointerMove}
              className="block w-full h-auto cursor-crosshair touch-none"
            />
            {hover && finePointer && canvasDataUrl && (
              <Loupe
                hover={hover}
                canvasSize={canvasSize}
                canvasDataUrl={canvasDataUrl}
                containerRef={containerRef}
              />
            )}
          </div>

          {hover && <HoverReadout hover={hover} onPick={onPick} />}

          {dominant.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2.5">
                <h3 className="text-[10px] uppercase font-bold tracking-[0.12em] text-slate-500 dark:text-slate-400">
                  Cores dominantes
                </h3>
                <div className="flex-1 h-px bg-slate-200/80 dark:bg-slate-800" />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {dominant.map((color, i) => (
                  <ColorSwatch
                    key={`${color}-${i}`}
                    hex={color}
                    size="sm"
                    onSelect={onPick}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Section>
  )
}

function HoverReadout({
  hover,
  onPick,
}: {
  hover: HoverState
  onPick: (hex: string) => void
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5 bg-white dark:bg-slate-950/40 animate-fade-in">
      <div
        className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg border border-slate-300 dark:border-slate-700 shadow-inner-soft flex-shrink-0"
        style={{ backgroundColor: hover.color }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Pixel
        </p>
        <p className="font-mono text-sm text-slate-800 dark:text-slate-100 truncate">
          {hover.color.toUpperCase()}
        </p>
      </div>
      <Button variant="primary" size="sm" onClick={() => onPick(hover.color)}>
        Selecionar
      </Button>
    </div>
  )
}

function Dropzone({
  dragging,
  onDragOver,
  onDragLeave,
  onDrop,
  onFileChange,
}: {
  dragging: boolean
  onDragOver: (e: DragEvent<HTMLElement>) => void
  onDragLeave: () => void
  onDrop: (e: DragEvent<HTMLElement>) => void
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void
}) {
  return (
    <label
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`
        group relative flex flex-col items-center justify-center gap-3 rounded-2xl
        border-2 border-dashed py-12 px-6 cursor-pointer overflow-hidden
        transition-all duration-300
        ${
          dragging
            ? 'border-violet-500 bg-violet-50 dark:bg-violet-500/10 scale-[1.01]'
            : 'border-slate-300 dark:border-slate-700 hover:border-violet-400 dark:hover:border-violet-500 bg-slate-50/40 dark:bg-slate-950/30 hover:bg-white dark:hover:bg-slate-900/50'
        }
      `}
    >
      <div
        className={`
          absolute inset-0 bg-grad-subtle opacity-0 transition-opacity
          ${dragging ? 'opacity-100' : 'group-hover:opacity-60'}
        `}
      />
      <div className="relative h-14 w-14 rounded-2xl bg-grad-brand flex items-center justify-center text-white shadow-soft-lg group-hover:shadow-soft-xl transition-shadow">
        <UploadIcon />
      </div>
      <div className="relative text-center">
        <p className="font-semibold text-slate-800 dark:text-slate-100">
          {dragging ? 'Solte para analisar' : 'Clique ou arraste uma imagem'}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          PNG, JPG, WEBP — processamento local
        </p>
      </div>
      <input type="file" accept="image/*" onChange={onFileChange} className="hidden" />
    </label>
  )
}

interface LoupeProps {
  hover: HoverState
  canvasSize: CanvasSize
  canvasDataUrl: string
  containerRef: React.RefObject<HTMLDivElement>
}

function Loupe({ hover, canvasSize, canvasDataUrl, containerRef }: LoupeProps) {
  const container = containerRef.current
  if (!container) return null

  const rect = container.getBoundingClientRect()
  const margin = 16
  const xRight = hover.x + margin + LOUPE_SIZE > rect.width
  const yBottom = hover.y + margin + LOUPE_SIZE > rect.height
  const left = xRight ? hover.x - LOUPE_SIZE - margin : hover.x + margin
  const top = yBottom ? hover.y - LOUPE_SIZE - margin : hover.y + margin

  const bgWidth = canvasSize.width * LOUPE_ZOOM
  const bgHeight = canvasSize.height * LOUPE_ZOOM
  const bgX = -hover.cx * LOUPE_ZOOM + LOUPE_SIZE / 2
  const bgY = -hover.cy * LOUPE_ZOOM + LOUPE_SIZE / 2

  const textColor = bestTextColor(hover.color)

  return (
    <div
      className="pointer-events-none absolute rounded-2xl shadow-soft-xl overflow-hidden animate-fade-in ring-2 ring-white dark:ring-slate-900"
      style={{
        width: LOUPE_SIZE,
        height: LOUPE_SIZE + 22,
        left,
        top,
        backgroundColor: '#000',
      }}
    >
      <div
        className="h-[128px] w-full"
        style={{
          backgroundImage: `url(${canvasDataUrl})`,
          backgroundSize: `${bgWidth}px ${bgHeight}px`,
          backgroundPosition: `${bgX}px ${bgY}px`,
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
        }}
      />
      <div className="absolute top-16 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-white mix-blend-difference" />
      <span
        className="block text-center text-[10px] font-mono font-bold py-1 tabular-nums"
        style={{ backgroundColor: hover.color, color: textColor }}
      >
        {hover.color.toUpperCase()}
      </span>
    </div>
  )
}

function UploadIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  )
}

function SwapIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  )
}
