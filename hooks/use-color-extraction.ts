import { useState } from 'react'
import type { ColorPalette } from '@/lib/types'

export function useColorExtraction() {
  const [palette, setPalette] = useState<ColorPalette | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const extractColors = async (file: File) => {
    setLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('image', file)

      const response = await fetch('/api/extract-colors', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to extract colors')
      }

      setPalette(data.palette)
      return data.palette
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setPalette(null)
    setError(null)
  }

  return {
    palette,
    loading,
    error,
    extractColors,
    reset,
  }
}
