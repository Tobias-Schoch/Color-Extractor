import { colord } from 'colord'
import type { ExtractedColor, PaletteAnalysis } from '@/lib/types'

export function analyzePalette(colors: ExtractedColor[]): PaletteAnalysis {
  const temperature = getTemperature(colors)
  const mood = getMood(colors)
  const variety = getVariety(colors)
  const distribution = getDistribution(colors)
  const dominantColors = colors.slice(0, 3).map(c => c.hex)
  const qualityScore = calculateQualityScore(colors)
  const suggestedUse = getSuggestedUse(colors, mood, temperature)

  return {
    mood,
    temperature,
    variety,
    dominantColors,
    distribution,
    qualityScore,
    suggestedUse,
  }
}

function getTemperature(colors: ExtractedColor[]): 'warm' | 'cool' | 'neutral' {
  let warmScore = 0
  let coolScore = 0

  colors.forEach(color => {
    const hue = color.hsl[0]
    // Warm colors: red to yellow (0-60, 300-360)
    if ((hue >= 0 && hue <= 60) || hue >= 300) {
      warmScore += color.population
    }
    // Cool colors: cyan to blue (180-300)
    else if (hue >= 180 && hue <= 300) {
      coolScore += color.population
    }
  })

  if (warmScore > coolScore * 1.5) return 'warm'
  if (coolScore > warmScore * 1.5) return 'cool'
  return 'neutral'
}

function getMood(colors: ExtractedColor[]): string {
  const avgSaturation = colors.reduce((sum, c) => sum + c.hsl[1], 0) / colors.length
  const avgLightness = colors.reduce((sum, c) => sum + c.hsl[2], 0) / colors.length

  if (avgSaturation > 60 && avgLightness > 50) return 'Energetic & Bold'
  if (avgSaturation < 30 && avgLightness > 70) return 'Calm & Serene'
  if (avgSaturation > 50 && avgLightness < 40) return 'Deep & Dramatic'
  if (avgSaturation < 40) return 'Sophisticated & Muted'
  if (avgLightness > 75) return 'Light & Airy'
  if (avgLightness < 30) return 'Dark & Moody'

  return 'Balanced & Versatile'
}

function getVariety(colors: ExtractedColor[]): number {
  if (colors.length < 2) return 0

  let totalDifference = 0
  let comparisons = 0

  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      const c1 = colord(colors[i].hex)
      const c2 = colord(colors[j].hex)

      // Calculate hue difference
      const hueDiff = Math.abs(colors[i].hsl[0] - colors[j].hsl[0])
      const normalizedHueDiff = Math.min(hueDiff, 360 - hueDiff) / 180

      totalDifference += normalizedHueDiff
      comparisons++
    }
  }

  return comparisons > 0 ? Math.min(100, (totalDifference / comparisons) * 100) : 0
}

function getDistribution(colors: ExtractedColor[]): { color: string; percentage: number }[] {
  const totalPopulation = colors.reduce((sum, c) => sum + c.population, 0)

  return colors.map(color => ({
    color: color.hex,
    percentage: Math.round((color.population / totalPopulation) * 100),
  }))
}

function calculateQualityScore(colors: ExtractedColor[]): number {
  let score = 0

  // Variety score (0-40 points)
  const variety = getVariety(colors)
  score += (variety / 100) * 40

  // Number of colors (0-30 points)
  score += Math.min(30, colors.length * 5)

  // Accessibility score (0-30 points)
  const accessibleColors = colors.filter(
    c => c.accessibility.wcagAA
  ).length
  score += (accessibleColors / colors.length) * 30

  return Math.round(score)
}

function getSuggestedUse(
  colors: ExtractedColor[],
  mood: string,
  temperature: 'warm' | 'cool' | 'neutral'
): string {
  const variety = getVariety(colors)

  if (variety > 70) {
    return 'Perfect for creative brands, vibrant designs, and eye-catching visuals'
  }

  if (variety < 30) {
    return 'Great for minimalist designs, monochromatic themes, and subtle branding'
  }

  if (temperature === 'warm') {
    return 'Ideal for energetic brands, food industry, and welcoming designs'
  }

  if (temperature === 'cool') {
    return 'Perfect for tech brands, professional services, and calming interfaces'
  }

  return 'Versatile palette suitable for a wide range of design applications'
}
