import { colord } from 'colord'
import type { ColorFormats } from '@/lib/types'

export function getAllFormats(hex: string): ColorFormats {
  const color = colord(hex)
  const rgb = color.toRgb()
  const hsl = color.toHsl()
  const hsv = color.toHsv()

  // CMYK conversion (approximation)
  const r = rgb.r / 255
  const g = rgb.g / 255
  const b = rgb.b / 255
  const k = 1 - Math.max(r, g, b)
  const c = k === 1 ? 0 : (1 - r - k) / (1 - k)
  const m = k === 1 ? 0 : (1 - g - k) / (1 - k)
  const y = k === 1 ? 0 : (1 - b - k) / (1 - k)

  return {
    hex: hex.toUpperCase(),
    rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    hsl: `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%)`,
    hsv: `hsv(${Math.round(hsv.h)}, ${Math.round(hsv.s)}%, ${Math.round(hsv.v)}%)`,
    cmyk: `cmyk(${Math.round(c * 100)}%, ${Math.round(m * 100)}%, ${Math.round(y * 100)}%, ${Math.round(k * 100)}%)`,
    css: `--color: ${hex};`,
    tailwind: `'color': '${hex}'`,
    scss: `$color: ${hex};`,
  }
}

export function formatColor(hex: string, format: string): string {
  const formats = getAllFormats(hex)
  return formats[format as keyof ColorFormats] || hex
}

export function rgbToHex(r: number, g: number, b: number): string {
  return colord({ r, g, b }).toHex()
}

export function hslToHex(h: number, s: number, l: number): string {
  return colord({ h, s, l }).toHex()
}
