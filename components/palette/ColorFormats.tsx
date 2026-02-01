'use client'

import { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { CopyButton } from './CopyButton'
import { getAllFormats } from '@/lib/color/converter'

interface ColorFormatsProps {
  hex: string
}

export function ColorFormats({ hex }: ColorFormatsProps) {
  const [activeFormat, setActiveFormat] = useState('hex')
  const formats = getAllFormats(hex)

  const formatOptions = [
    { key: 'hex', label: 'HEX', value: formats.hex },
    { key: 'rgb', label: 'RGB', value: formats.rgb },
    { key: 'hsl', label: 'HSL', value: formats.hsl },
    { key: 'hsv', label: 'HSV', value: formats.hsv },
  ]

  return (
    <div className="space-y-2">
      <Tabs value={activeFormat} onValueChange={setActiveFormat}>
        <TabsList className="grid w-full grid-cols-4">
          {formatOptions.map((format) => (
            <TabsTrigger key={format.key} value={format.key}>
              {format.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {formatOptions.map((format) => (
          <TabsContent key={format.key} value={format.key}>
            <div className="flex items-center gap-2 p-3 bg-muted rounded-lg font-mono text-sm">
              <code className="flex-1">{format.value}</code>
              <CopyButton text={format.value} label={format.label} />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
