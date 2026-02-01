'use client'

import { motion } from 'framer-motion'
import { Palette, Upload } from 'lucide-react'

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="mb-6"
      >
        <div className="relative">
          <Palette className="w-24 h-24 text-purple-300" />
          <Upload className="w-10 h-10 text-purple-500 absolute -bottom-2 -right-2" />
        </div>
      </motion.div>

      <h3 className="text-2xl font-semibold text-gray-900 mb-2">
        No palette yet
      </h3>
      <p className="text-gray-500 max-w-md">
        Upload an image to extract its color palette and unlock detailed analysis
      </p>
    </motion.div>
  )
}
