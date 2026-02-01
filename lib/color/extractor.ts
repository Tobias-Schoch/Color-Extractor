import Vibrant from 'node-vibrant'
import { colord, extend } from 'colord'
import a11yPlugin from 'colord/plugins/a11y'
import type { ExtractedColor } from '@/lib/types'

extend([a11yPlugin])

export async function extractPalette(imageBuffer: Buffer): Promise<ExtractedColor[]> {
  const vibrant = new Vibrant(imageBuffer, {
    colorCount: 64,
    quality: 5,
  })

  const palette = await vibrant.getPalette()

  const colors: ExtractedColor[] = []

  for (const [swatchName, swatch] of Object.entries(palette)) {
    if (!swatch) continue

    const color = colord(swatch.hex)
    const hsl = color.toHsl()
    const hsv = color.toHsv()
    const rgb = swatch.rgb

    const contrastWhite = color.contrast('#ffffff')
    const contrastBlack = color.contrast('#000000')

    colors.push({
      hex: swatch.hex,
      rgb: [Math.round(rgb[0]), Math.round(rgb[1]), Math.round(rgb[2])],
      hsl: [Math.round(hsl.h), Math.round(hsl.s), Math.round(hsl.l)],
      hsv: [Math.round(hsv.h), Math.round(hsv.s), Math.round(hsv.v)],
      population: swatch.population,
      name: swatchName,
      accessibility: {
        contrastWhite,
        contrastBlack,
        wcagAA: contrastWhite >= 4.5 || contrastBlack >= 4.5,
        wcagAAA: contrastWhite >= 7 || contrastBlack >= 7,
        recommendedTextColor: contrastWhite > contrastBlack ? 'white' : 'black',
      },
      mood: getColorMood(hsl),
      usageSuggestion: getUsageSuggestion(hsl, contrastWhite, contrastBlack),
    })
  }

  return colors.sort((a, b) => b.population - a.population)
}

function getColorMood(hsl: { h: number; s: number; l: number }): string {
  const { h, s, l } = hsl

  if (s < 20) return 'neutral'
  if (l > 80) return 'light'
  if (l < 20) return 'dark'
  if (s > 60 && l > 50) return 'vibrant'
  if (s < 40) return 'muted'

  return 'balanced'
}

function getUsageSuggestion(
  hsl: { h: number; s: number; l: number },
  contrastWhite: number,
  contrastBlack: number
): string {
  const { s, l } = hsl

  if (contrastWhite >= 7) return 'Great for backgrounds with white text'
  if (contrastBlack >= 7) return 'Great for backgrounds with black text'
  if (s > 60 && l > 40 && l < 60) return 'Perfect for accents and call-to-actions'
  if (s < 30 && l > 80) return 'Ideal for subtle backgrounds'
  if (s > 70) return 'Best for highlights and emphasis'

  return 'Versatile color for various uses'
}
