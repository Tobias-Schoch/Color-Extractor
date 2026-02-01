import { colord, extend } from 'colord'
import a11yPlugin from 'colord/plugins/a11y'

extend([a11yPlugin])

export interface AccessibilityReport {
  ratio: number
  level: 'AAA' | 'AA' | 'Fail'
  normalText: boolean
  largeText: boolean
}

export function getContrastRatio(color1: string, color2: string): number {
  const c1 = colord(color1)
  const c2 = colord(color2)
  return c1.contrast(c2)
}

export function getAccessibilityReport(
  foreground: string,
  background: string
): AccessibilityReport {
  const ratio = getContrastRatio(foreground, background)

  let level: 'AAA' | 'AA' | 'Fail' = 'Fail'
  if (ratio >= 7) level = 'AAA'
  else if (ratio >= 4.5) level = 'AA'

  return {
    ratio,
    level,
    normalText: ratio >= 4.5,
    largeText: ratio >= 3,
  }
}

export function findBestTextColor(backgroundColor: string): string {
  const bg = colord(backgroundColor)
  const whiteContrast = bg.contrast('#ffffff')
  const blackContrast = bg.contrast('#000000')

  return whiteContrast > blackContrast ? '#ffffff' : '#000000'
}

export function getAccessibilityScore(colors: string[]): number {
  let totalScore = 0
  let comparisons = 0

  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      const ratio = getContrastRatio(colors[i], colors[j])
      if (ratio >= 7) totalScore += 3
      else if (ratio >= 4.5) totalScore += 2
      else if (ratio >= 3) totalScore += 1
      comparisons++
    }
  }

  return comparisons > 0 ? totalScore / comparisons : 0
}
