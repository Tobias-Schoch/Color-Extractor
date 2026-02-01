'use client'

import { motion } from 'framer-motion'
import { Download, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ColorCard } from './ColorCard'
import type { ColorPalette } from '@/lib/types'
import { ExportMenu } from '@/components/export/ExportMenu'

interface PaletteDisplayProps {
  palette: ColorPalette
}

export function PaletteDisplay({ palette }: PaletteDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Your Color Palette
            </h2>
            <p className="text-gray-600">
              {palette.analysis.mood} •{' '}
              <span className="capitalize">{palette.analysis.temperature}</span> tones
            </p>
          </div>
          <div className="flex gap-2">
            <ExportMenu palette={palette} />
          </div>
        </div>

        {palette.analysis.suggestedUse && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg"
          >
            <p className="text-sm text-purple-900">
              <span className="font-semibold">Suggested use:</span>{' '}
              {palette.analysis.suggestedUse}
            </p>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {palette.colors.map((color, index) => (
          <ColorCard key={color.hex} color={color} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-3xl font-bold text-purple-900">
              {palette.colors.length}
            </p>
            <p className="text-sm text-purple-700">Colors Extracted</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-900">
              {palette.analysis.qualityScore}
            </p>
            <p className="text-sm text-purple-700">Quality Score</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-900">
              {Math.round(palette.analysis.variety)}%
            </p>
            <p className="text-sm text-purple-700">Color Variety</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
