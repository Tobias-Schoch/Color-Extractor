import { useState } from 'react'
import toast from 'react-hot-toast'

export function useClipboard() {
  const [copied, setCopied] = useState(false)

  const copy = async (text: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast.success(`${label || 'Text'} copied to clipboard!`)

      setTimeout(() => {
        setCopied(false)
      }, 2000)

      return true
    } catch (error) {
      toast.error('Failed to copy to clipboard')
      return false
    }
  }

  return { copied, copy }
}
