# Palette Extractor

<div align="center">

  <h1>🎨 Palette Extractor</h1>
  <p>Extract beautiful color palettes from any image, instantly.</p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-black" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/TypeScript-5-blue" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License" />
  </p>

</div>

## Features

- **Intelligent Color Extraction** - Advanced algorithms for perceptually accurate palettes using node-vibrant
- **Accessibility First** - WCAG contrast ratios and compliance checking for every color
- **Color Harmonies** - Generate complementary, analogous, triadic, and tetradic color schemes
- **Multiple Formats** - Export in HEX, RGB, HSL, HSV, CMYK, CSS variables, Tailwind config, and SCSS
- **Fully Accessible** - WCAG AAA compliant with complete keyboard navigation
- **Responsive Design** - Beautiful on every device from mobile to desktop
- **Blazing Fast** - Server-side image optimization with Sharp
- **Export Options** - JSON, CSS, SCSS, Tailwind config downloads
- **Color Analysis** - Mood detection, temperature analysis, usage suggestions, and color theory insights
- **Premium UX** - Smooth animations powered by Framer Motion throughout

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 15 (App Router, React Server Components)
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS with custom design system
- **Animation**: Framer Motion for fluid animations
- **Color Processing**: node-vibrant for extraction, colord for manipulation
- **UI Components**: Radix UI primitives for accessibility
- **Icons**: Lucide React
- **Image Processing**: Sharp for server-side optimization

## Usage

1. **Upload Image**: Drag and drop an image or click to browse your files
2. **Extract Colors**: The app automatically extracts a beautiful palette
3. **Explore**: Click any color card for detailed information including:
   - All color formats (HEX, RGB, HSL, HSV, CMYK)
   - Accessibility scores and WCAG compliance
   - Color harmonies (complementary, analogous, triadic)
   - Tints and shades scale
4. **Copy**: One-click copying in any format
5. **Export**: Download your palette as JSON or copy as CSS/SCSS/Tailwind config

## Color Extraction Algorithm

The app uses **node-vibrant** with custom optimizations:

- **Perceptual color space analysis** - Colors are extracted in a way that matches human perception
- **Intelligent clustering** - Similar colors are grouped to provide diverse palettes
- **Population-based prominence** - More prominent colors in the image are prioritized
- **Accessibility scoring** - Every color is analyzed for WCAG compliance
- **Color theory calculations** - Automatic generation of harmonious color relationships

## Project Structure

```
palette-extractor/
├── app/                  # Next.js App Router
│   ├── api/              # API routes for server-side processing
│   ├── layout.tsx        # Root layout with fonts and metadata
│   ├── page.tsx          # Main page component
│   └── globals.css       # Global styles and CSS variables
├── components/           # React components
│   ├── ui/               # Reusable UI primitives (Radix-based)
│   ├── hero/             # Hero section with animations
│   ├── upload/           # Image upload components
│   ├── palette/          # Color palette display components
│   ├── analysis/         # Palette analysis components
│   ├── export/           # Export functionality
│   └── shared/           # Shared utilities
├── lib/                  # Utilities and business logic
│   └── color/            # Color extraction and analysis
├── hooks/                # Custom React hooks
└── public/               # Static assets
```

## Features Breakdown

### Color Information
- Natural language color names
- Multiple format support (HEX, RGB, HSL, HSV, CMYK)
- Accessibility contrast ratios
- WCAG AA/AAA compliance badges
- Population-based prominence indicators

### Analysis & Insights
- **Mood Detection**: Identifies emotional tone (Energetic, Calming, Professional, etc.)
- **Temperature Analysis**: Classifies palette as warm, cool, or neutral
- **Quality Scoring**: Rates palette diversity and accessibility
- **Usage Suggestions**: Recommends best use cases for your palette

### Export Options
- **JSON**: Complete palette data with all metadata
- **CSS Variables**: Ready-to-use CSS custom properties
- **Tailwind Config**: Drop into your tailwind.config.js
- **SCSS Variables**: For Sass/SCSS projects

### Accessibility
- Full keyboard navigation support
- Screen reader optimized
- WCAG AAA compliant interface
- High contrast mode support
- Reduced motion preferences respected

## Development

```bash
# Run dev server
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS 15+)
- Chrome Mobile (Android)

## Performance

The app is optimized for performance:

- Server-side image processing with Sharp
- Optimized bundle size with tree-shaking
- Lazy loading of heavy components
- Efficient color extraction algorithms
- Minimal runtime overhead

## License

MIT License - see [LICENSE](LICENSE) for details.

## Acknowledgments

- Inspired by Adobe Color, Coolors, and Palettable
- Built with modern web technologies
- Designed for developers and designers

---

<div align="center">
  <p>Made with precision and care</p>
</div>
