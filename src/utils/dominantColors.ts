import { rgbToHex } from './colorConversion'

// Simple histogram-based dominant color extraction.
// Quantizes colors into buckets so near-identical pixels collapse together.
export function extractDominantColors(
  imageData: ImageData,
  count = 6,
  quantization = 32,
): string[] {
  const { data } = imageData
  const buckets = new Map<string, { r: number; g: number; b: number; count: number }>()

  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3]
    if (alpha < 125) continue

    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    // skip near-white and near-black that dominate photos and aren't useful
    const brightness = (r + g + b) / 3
    if (brightness < 10 || brightness > 245) continue

    const qr = Math.round(r / quantization) * quantization
    const qg = Math.round(g / quantization) * quantization
    const qb = Math.round(b / quantization) * quantization
    const key = `${qr},${qg},${qb}`

    const bucket = buckets.get(key)
    if (bucket) {
      bucket.r += r
      bucket.g += g
      bucket.b += b
      bucket.count += 1
    } else {
      buckets.set(key, { r, g, b, count: 1 })
    }
  }

  const sorted = [...buckets.values()].sort((a, b) => b.count - a.count)
  return sorted.slice(0, count).map((bucket) =>
    rgbToHex({
      r: bucket.r / bucket.count,
      g: bucket.g / bucket.count,
      b: bucket.b / bucket.count,
    }),
  )
}
