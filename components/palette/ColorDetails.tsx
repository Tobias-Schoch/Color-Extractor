'use client'

import { Drawer } from 'vaul'
import { X, Palette as PaletteIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ExtractedColor } from '@/lib/types'
import { generateHarmony, generateTintsAndShades } from '@/lib/color/harmony'
import { getAllFormats } from '@/lib/color/converter'
import { CopyButton } from './CopyButton'

interface ColorDetailsProps {
  color: ExtractedColor
  open: boolean
  onClose: () => void
}

export function ColorDetails({ color, open, onClose }: ColorDetailsProps) {
  const formats = getAllFormats(color.hex)
  const harmony = generateHarmony(color.hex)
  const tints = generateTintsAndShades(color.hex)

  return (
    <Drawer.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-40" />
        <Drawer.Content className="bg-white flex flex-col rounded-t-[10px] h-[85vh] mt-24 fixed bottom-0 left-0 right-0 z-50">
          <div className="p-4 bg-white rounded-t-[10px] flex-1 overflow-y-auto">
            <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-gray-300 mb-8" />

            <div className="max-w-3xl mx-auto">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Color Details</h2>
                  <p className="text-gray-500 capitalize">{color.name}</p>
                </div>
                <Button size="icon" variant="ghost" onClick={onClose}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div
                className="w-full h-40 rounded-xl mb-8 shadow-lg"
                style={{ backgroundColor: color.hex }}
              />

              <div className="space-y-8">
                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <PaletteIcon className="w-5 h-5" />
                    All Formats
                  </h3>
                  <div className="grid gap-3">
                    {Object.entries(formats).map(([format, value]) => (
                      <div
                        key={format}
                        className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="text-sm font-medium text-gray-700 uppercase min-w-[80px]">
                          {format}
                        </span>
                        <code className="flex-1 font-mono text-sm text-gray-900">
                          {value}
                        </code>
                        <CopyButton text={value} label={format.toUpperCase()} />
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Accessibility
                  </h3>
                  <div className="grid gap-3">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Contrast vs White</span>
                        <span className="font-mono text-sm">
                          {color.accessibility.contrastWhite.toFixed(2)}:1
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Contrast vs Black</span>
                        <span className="font-mono text-sm">
                          {color.accessibility.contrastBlack.toFixed(2)}:1
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {color.accessibility.wcagAAA && (
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                          AAA Compliant
                        </span>
                      )}
                      {color.accessibility.wcagAA && !color.accessibility.wcagAAA && (
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                          AA Compliant
                        </span>
                      )}
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Color Harmonies
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(harmony).map(([type, colors]) => (
                      <div key={type}>
                        <p className="text-sm font-medium text-gray-700 mb-2 capitalize">
                          {type}
                        </p>
                        <div className="flex gap-2">
                          {colors.map((harmonyColor, i) => (
                            <div
                              key={i}
                              className="flex-1 h-16 rounded-lg shadow"
                              style={{ backgroundColor: harmonyColor }}
                              title={harmonyColor}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Tints & Shades
                  </h3>
                  <div className="flex gap-1 rounded-lg overflow-hidden shadow">
                    {tints.map((tint, i) => (
                      <div
                        key={i}
                        className="flex-1 h-12 hover:h-16 transition-all cursor-pointer"
                        style={{ backgroundColor: tint }}
                        title={tint}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
