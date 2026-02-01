import { NextRequest, NextResponse } from 'next/server'
import { extractPalette } from '@/lib/color/extractor'
import { analyzePalette } from '@/lib/color/analyzer'
import sharp from 'sharp'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('image') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Invalid file type. Please upload an image.' }, { status: 400 })
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large. Maximum size is 10MB.' }, { status: 400 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    // Optimize image with sharp
    const optimized = await sharp(buffer)
      .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 90 })
      .toBuffer()

    // Extract colors
    const colors = await extractPalette(optimized)

    // Analyze palette
    const analysis = analyzePalette(colors)

    return NextResponse.json({
      success: true,
      palette: {
        colors,
        analysis,
        timestamp: Date.now(),
      },
    })
  } catch (error) {
    console.error('Color extraction error:', error)
    return NextResponse.json(
      { error: 'Failed to extract colors. Please try a different image.' },
      { status: 500 }
    )
  }
}
