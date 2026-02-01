'use client'

import { motion } from 'framer-motion'
import { Sparkles, Thermometer, Award, Lightbulb } from 'lucide-react'
import type { PaletteAnalysis } from '@/lib/types'

interface PaletteAnalysisProps {
  analysis: PaletteAnalysis
}

export function PaletteAnalysisComponent({ analysis }: PaletteAnalysisProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-500 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900">Mood</h3>
          </div>
          <p className="text-2xl font-bold text-purple-900">{analysis.mood}</p>
        </div>

        <div className="p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-pink-500 rounded-lg">
              <Thermometer className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900">Temperature</h3>
          </div>
          <p className="text-2xl font-bold text-pink-900 capitalize">
            {analysis.temperature}
          </p>
        </div>

        <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <Award className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900">Quality</h3>
          </div>
          <p className="text-2xl font-bold text-blue-900">
            {analysis.qualityScore}/100
          </p>
        </div>

        <div className="p-6 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-amber-500 rounded-lg">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-semibold text-gray-900">Variety</h3>
          </div>
          <p className="text-2xl font-bold text-amber-900">
            {Math.round(analysis.variety)}%
          </p>
        </div>
      </div>

      {analysis.distribution && analysis.distribution.length > 0 && (
        <div className="mt-6 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Color Distribution</h3>
          <div className="flex gap-1 h-8 rounded-lg overflow-hidden">
            {analysis.distribution.map((item, i) => (
              <div
                key={i}
                className="transition-all hover:opacity-80 cursor-pointer"
                style={{
                  backgroundColor: item.color,
                  width: `${item.percentage}%`,
                }}
                title={`${item.color}: ${item.percentage}%`}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
