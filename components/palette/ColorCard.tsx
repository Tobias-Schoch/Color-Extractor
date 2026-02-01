'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Info } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { ExtractedColor } from '@/lib/types'
import { CopyButton } from './CopyButton'
import { ColorFormats } from './ColorFormats'
import { ColorDetails } from './ColorDetails'
import { Button } from '@/components/ui/button'

interface ColorCardProps {
  color: ExtractedColor
  index: number
}

export function ColorCard({ color, index }: ColorCardProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const textColor = color.accessibility.recommendedTextColor

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{
          delay: index * 0.05,
          type: 'spring',
          stiffness: 300,
          damping: 25,
        }}
        whileHover={{ scale: 1.03, y: -5 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
        style={{
          boxShadow: isHovered
            ? `0 20px 40px ${color.hex}40, 0 0 60px ${color.hex}20`
            : undefined,
        }}
      >
        <div
          className="h-48 relative transition-all duration-300"
          style={{ backgroundColor: color.hex }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
          />

          <div
            className={cn(
              'absolute top-4 right-4 flex gap-2',
              textColor === 'white' ? 'text-white' : 'text-black'
            )}
          >
            <CopyButton text={color.hex} label="Color" />
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setShowDetails(true)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Info className="w-4 h-4" />
            </Button>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="h-1 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white/60"
                style={{ width: `${Math.min(100, color.population / 1000)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="p-5 bg-white">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-mono text-xl font-bold text-gray-900">
                {color.hex}
              </h3>
              <p className="text-sm text-gray-500 capitalize">{color.name}</p>
            </div>
            {color.mood && (
              <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                {color.mood}
              </span>
            )}
          </div>

          <div className="text-xs text-gray-600 space-y-1 mb-3">
            <p>RGB: {color.rgb.join(', ')}</p>
            <p>HSL: {color.hsl.join(', ')}</p>
          </div>

          {color.usageSuggestion && (
            <p className="text-xs text-gray-500 italic">{color.usageSuggestion}</p>
          )}

          {color.accessibility.wcagAA && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                {color.accessibility.wcagAAA ? 'AAA' : 'AA'} Accessible
              </span>
            </div>
          )}
        </div>
      </motion.div>

      <ColorDetails
        color={color}
        open={showDetails}
        onClose={() => setShowDetails(false)}
      />
    </>
  )
}
