'use client'

import { motion } from 'framer-motion'

interface GradientOrbProps {
  color1: string
  color2: string
  size: number
  top?: string
  left?: string
  right?: string
  bottom?: string
  delay?: number
}

export function GradientOrb({
  color1,
  color2,
  size,
  top,
  left,
  right,
  bottom,
  delay = 0,
}: GradientOrbProps) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl opacity-30"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color1}, ${color2})`,
        top,
        left,
        right,
        bottom,
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 20, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}
