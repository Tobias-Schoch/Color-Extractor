'use client'

import { useState } from 'react'
import { HeroSection } from '@/components/hero/HeroSection'
import { ImageUploader } from '@/components/upload/ImageUploader'
import { PaletteDisplay } from '@/components/palette/PaletteDisplay'
import { PaletteAnalysisComponent } from '@/components/analysis/PaletteAnalysis'
import { EmptyState } from '@/components/shared/EmptyState'
import { useColorExtraction } from '@/hooks/use-color-extraction'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const { palette, loading, error, extractColors, reset } = useColorExtraction()

  const handleImageSelect = async (file: File) => {
    setUploadedImage(file)
    try {
      await extractColors(file)
    } catch (err) {
      console.error('Failed to extract colors:', err)
    }
  }

  const handleClear = () => {
    setUploadedImage(null)
    reset()
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-purple-50/30 to-white">
      <HeroSection />

      <div className="py-12">
        <ImageUploader
          onImageSelect={handleImageSelect}
          loading={loading}
          error={error}
          uploadedImage={uploadedImage}
          onClear={handleClear}
        />
      </div>

      {palette ? (
        <>
          <PaletteAnalysisComponent analysis={palette.analysis} />
          <PaletteDisplay palette={palette} />
        </>
      ) : !uploadedImage && !loading ? (
        <EmptyState />
      ) : null}

      <footer className="py-12 text-center text-sm text-gray-500">
        <p>
          Built with Next.js, TypeScript, and Tailwind CSS •{' '}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:underline"
          >
            View on GitHub
          </a>
        </p>
      </footer>
    </main>
  )
}
