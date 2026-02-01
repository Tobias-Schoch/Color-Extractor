'use client'

import { motion } from 'framer-motion'
import { Sparkles, Palette, Zap } from 'lucide-react'
import { GradientOrb } from './GradientOrb'

export function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-purple-50 via-white to-white">
      <GradientOrb
        color1="rgba(168, 85, 247, 0.4)"
        color2="rgba(236, 72, 153, 0.4)"
        size={400}
        top="10%"
        left="10%"
        delay={0}
      />
      <GradientOrb
        color1="rgba(59, 130, 246, 0.4)"
        color2="rgba(147, 51, 234, 0.4)"
        size={350}
        top="60%"
        right="15%"
        delay={1}
      />
      <GradientOrb
        color1="rgba(236, 72, 153, 0.4)"
        color2="rgba(252, 211, 77, 0.4)"
        size={300}
        bottom="10%"
        left="50%"
        delay={2}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4" />
            Extract Perfect Color Palettes
          </motion.div>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          From Any Image
          <br />
          Instantly
        </motion.h1>

        <motion.p
          className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Upload an image and discover its hidden color palette with intelligent
          analysis, accessibility scores, and export options.
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-8 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-purple-600" />
            <span>Intelligent Extraction</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-pink-600" />
            <span>Instant Analysis</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
