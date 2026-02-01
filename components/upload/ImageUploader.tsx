'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Image as ImageIcon, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/cn'
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from '@/lib/constants'
import { formatBytes } from '@/lib/utils'
import { ImagePreview } from './ImagePreview'

interface ImageUploaderProps {
  onImageSelect: (file: File) => void
  loading?: boolean
  error?: string | null
  uploadedImage?: File | null
  onClear?: () => void
}

export function ImageUploader({
  onImageSelect,
  loading = false,
  error = null,
  uploadedImage = null,
  onClear,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null)

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (file) {
        onImageSelect(file)
        const reader = new FileReader()
        reader.onload = () => {
          setPreview(reader.result as string)
        }
        reader.readAsDataURL(file)
      }
    },
    [onImageSelect]
  )

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif'],
    },
    maxSize: MAX_FILE_SIZE,
    maxFiles: 1,
    disabled: loading,
  })

  const handleClear = () => {
    setPreview(null)
    if (onClear) onClear()
  }

  if (preview && uploadedImage) {
    return (
      <ImagePreview
        src={preview}
        fileName={uploadedImage.name}
        fileSize={uploadedImage.size}
        onClear={handleClear}
        loading={loading}
      />
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div
        {...getRootProps()}
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-12 transition-all cursor-pointer',
          'hover:border-purple-400 hover:bg-purple-50/50',
          isDragActive && 'border-purple-500 bg-purple-50 scale-105',
          isDragReject && 'border-red-500 bg-red-50',
          error && 'border-red-500',
          loading && 'pointer-events-none opacity-50'
        )}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center justify-center gap-4">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-purple-600"
              >
                <Loader2 className="w-16 h-16 animate-spin" />
              </motion.div>
            ) : isDragActive ? (
              <motion.div
                key="drag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-purple-600"
              >
                <ImageIcon className="w-16 h-16" />
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-red-600"
              >
                <AlertCircle className="w-16 h-16" />
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-gray-400"
              >
                <Upload className="w-16 h-16" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-center">
            {loading ? (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Analyzing colors...
                </h3>
                <p className="text-gray-500">
                  Extracting the perfect palette from your image
                </p>
              </div>
            ) : error ? (
              <div>
                <h3 className="text-xl font-semibold text-red-900 mb-2">
                  Upload failed
                </h3>
                <p className="text-red-600">{error}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Please try again with a different image
                </p>
              </div>
            ) : isDragActive ? (
              <div>
                <h3 className="text-xl font-semibold text-purple-900 mb-2">
                  Drop it here!
                </h3>
                <p className="text-purple-600">Release to upload your image</p>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Drop your image here
                </h3>
                <p className="text-gray-500 mb-4">or click to browse</p>
                <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
                  <span className="px-3 py-1 bg-gray-100 rounded-full">
                    JPG, PNG, WebP, GIF
                  </span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">
                    Max {formatBytes(MAX_FILE_SIZE)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {isDragActive && (
          <motion.div
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </div>
    </motion.div>
  )
}
