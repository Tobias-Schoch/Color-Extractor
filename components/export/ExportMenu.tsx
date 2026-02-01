'use client'

import { Download, FileJson, FileCode, Palette as PaletteIcon } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import type { ColorPalette } from '@/lib/types'
import { downloadJSON } from '@/lib/utils'
import { useClipboard } from '@/hooks/use-clipboard'

interface ExportMenuProps {
  palette: ColorPalette
}

export function ExportMenu({ palette }: ExportMenuProps) {
  const { copy } = useClipboard()

  const exportAsJSON = () => {
    downloadJSON(palette, `palette-${palette.timestamp}.json`)
  }

  const exportAsCSSVariables = () => {
    const css = palette.colors
      .map((color, i) => `  --color-${i + 1}: ${color.hex};`)
      .join('\n')
    const content = `:root {\n${css}\n}`
    copy(content, 'CSS Variables')
  }

  const exportAsTailwind = () => {
    const config = palette.colors.map((color, i) => `    'color-${i + 1}': '${color.hex}',`)
    const content = `colors: {\n${config.join('\n')}\n}`
    copy(content, 'Tailwind Config')
  }

  const exportAsSCSS = () => {
    const scss = palette.colors
      .map((color, i) => `$color-${i + 1}: ${color.hex};`)
      .join('\n')
    copy(scss, 'SCSS Variables')
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={exportAsJSON}>
          <FileJson className="w-4 h-4 mr-2" />
          Download as JSON
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={exportAsCSSVariables}>
          <FileCode className="w-4 h-4 mr-2" />
          Copy as CSS Variables
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportAsTailwind}>
          <FileCode className="w-4 h-4 mr-2" />
          Copy as Tailwind Config
        </DropdownMenuItem>
        <DropdownMenuItem onClick={exportAsSCSS}>
          <FileCode className="w-4 h-4 mr-2" />
          Copy as SCSS Variables
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
