'use client'

import { motion } from 'framer-motion'
import { X, Image as ImageIcon, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatBytes } from '@/lib/utils'

interface ImagePreviewProps {
  src: string
  fileName: string
  fileSize: number
  onClear: () => void
  loading?: boolean
}

export function ImagePreview({
  src,
  fileName,
  fileSize,
  onClear,
  loading = false,
}: ImagePreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative group rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
        <img
          src={src}
          alt={fileName}
          className="w-full h-auto object-cover max-h-96"
        />

        {loading && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center text-white">
              <Loader2 className="w-12 h-12 animate-spin mx-auto mb-3" />
              <p className="text-lg font-semibold">Extracting colors...</p>
            </div>
          </div>
        )}

        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="secondary"
            onClick={onClear}
            disabled={loading}
            className="shadow-lg"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{fileName}</p>
              <p className="text-sm text-white/80">{formatBytes(fileSize)}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
