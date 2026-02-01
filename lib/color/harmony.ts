import { colord } from 'colord'
import type { ColorHarmony } from '@/lib/types'

export function generateHarmony(hex: string): ColorHarmony {
  const color = colord(hex)
  const hsl = color.toHsl()

  return {
    complementary: getComplementary(hsl.h),
    analogous: getAnalogous(hsl.h, hsl.s, hsl.l),
    triadic: getTriadic(hsl.h, hsl.s, hsl.l),
    tetradic: getTetradic(hsl.h, hsl.s, hsl.l),
    monochromatic: getMonochromatic(hsl.h, hsl.s, hsl.l),
  }
}

function getComplementary(hue: number): string[] {
  const complementaryHue = (hue + 180) % 360
  return [
    colord({ h: hue, s: 70, l: 50 }).toHex(),
    colord({ h: complementaryHue, s: 70, l: 50 }).toHex(),
  ]
}

function getAnalogous(hue: number, sat: number, light: number): string[] {
  return [
    colord({ h: (hue - 30 + 360) % 360, s: sat, l: light }).toHex(),
    colord({ h: hue, s: sat, l: light }).toHex(),
    colord({ h: (hue + 30) % 360, s: sat, l: light }).toHex(),
  ]
}

function getTriadic(hue: number, sat: number, light: number): string[] {
  return [
    colord({ h: hue, s: sat, l: light }).toHex(),
    colord({ h: (hue + 120) % 360, s: sat, l: light }).toHex(),
    colord({ h: (hue + 240) % 360, s: sat, l: light }).toHex(),
  ]
}

function getTetradic(hue: number, sat: number, light: number): string[] {
  return [
    colord({ h: hue, s: sat, l: light }).toHex(),
    colord({ h: (hue + 90) % 360, s: sat, l: light }).toHex(),
    colord({ h: (hue + 180) % 360, s: sat, l: light }).toHex(),
    colord({ h: (hue + 270) % 360, s: sat, l: light }).toHex(),
  ]
}

function getMonochromatic(hue: number, sat: number, light: number): string[] {
  return [
    colord({ h: hue, s: sat, l: 20 }).toHex(),
    colord({ h: hue, s: sat, l: 35 }).toHex(),
    colord({ h: hue, s: sat, l: 50 }).toHex(),
    colord({ h: hue, s: sat, l: 65 }).toHex(),
    colord({ h: hue, s: sat, l: 80 }).toHex(),
  ]
}

export function generateTintsAndShades(hex: string, steps: number = 10): string[] {
  const color = colord(hex)
  const hsl = color.toHsl()
  const result: string[] = []

  for (let i = 0; i < steps; i++) {
    const lightness = 10 + (i * 80) / (steps - 1)
    result.push(colord({ h: hsl.h, s: hsl.s, l: lightness }).toHex())
  }

  return result
}
