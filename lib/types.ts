export interface ExtractedColor {
  hex: string
  rgb: [number, number, number]
  hsl: [number, number, number]
  hsv: [number, number, number]
  population: number
  name: string
  accessibility: {
    contrastWhite: number
    contrastBlack: number
    wcagAA: boolean
    wcagAAA: boolean
    recommendedTextColor: 'white' | 'black'
  }
  mood?: string
  usageSuggestion?: string
}

export interface ColorPalette {
  colors: ExtractedColor[]
  analysis: PaletteAnalysis
  timestamp: number
}

export interface PaletteAnalysis {
  mood: string
  temperature: 'warm' | 'cool' | 'neutral'
  variety: number
  dominantColors: string[]
  distribution: { color: string; percentage: number }[]
  qualityScore: number
  suggestedUse: string
}

export interface ColorFormats {
  hex: string
  rgb: string
  hsl: string
  hsv: string
  cmyk: string
  css: string
  tailwind: string
  scss: string
}

export interface ColorHarmony {
  complementary: string[]
  analogous: string[]
  triadic: string[]
  tetradic: string[]
  monochromatic: string[]
}

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsv' | 'cmyk'
