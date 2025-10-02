# Portfolio Showcase

An interactive, highly-animated Next.js portfolio showcasing three full-stack cloud applications built with Next.js and AWS.

## 🚀 Features

- **Next.js 14 App Router** - Utilizing the latest Next.js features
- **TypeScript** - Full type safety throughout the application
- **Framer Motion** - Smooth, GPU-accelerated animations
- **Tailwind CSS** - Modern utility-first styling
- **Edge Functions** - Fast API responses with edge runtime
- **ISR** - Incremental Static Regeneration for project pages
- **Server Components** - Optimized server-side rendering
- **Responsive Design** - Mobile-first, works on all devices
- **Accessibility** - WCAG AA compliant with keyboard navigation

## 📁 Project Structure

```
├── app/                      # Next.js App Router
│   ├── api/                 # API routes (Edge Runtime)
│   ├── projects/[id]/       # Dynamic project pages
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/              # React components
│   ├── Hero.tsx            # Animated hero section
│   ├── ProjectCard.tsx     # 3D-tilt project cards
│   └── AnimatedGradient.tsx # Canvas background
├── lib/                    # Utility functions
│   ├── api.ts             # Data fetching with caching
│   └── utils.ts           # Helper functions
├── types/                  # TypeScript definitions
│   └── project.ts         # Project type definitions
└── public/                # Static assets
    └── data/
        └── projects.json  # Project metadata
```

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import repository in Vercel
3. Deploy automatically

### Deploy to AWS

See the PRD for detailed AWS deployment instructions using:
- CloudFront + S3 for static hosting
- Lambda@Edge for dynamic routes
- CDK or Terraform for infrastructure

## 🎨 Customization

### Update Project Data

Edit `public/data/projects.json` to add or modify projects. The structure follows:

```json
{
  "id": "project-slug",
  "title": "Project Title",
  "shortDescription": "Brief description",
  "longDescription": "Detailed description with multiple paragraphs",
  "metrics": {
    "dailyRequests": 12000,
    "avgLatencyMs": 85,
    "costSavingsPercent": 67
  },
  "features": ["Feature 1", "Feature 2"],
  "techStack": ["Next.js", "AWS"],
  "images": ["/assets/project/hero.webp"]
}
```

### Customize Styling

- **Colors**: Edit `tailwind.config.ts` to change gradient colors
- **Fonts**: Update `app/layout.tsx` to change typography
- **Animations**: Modify `app/globals.css` motion tokens

## 🧪 Testing

```bash
# Run tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

## 📊 Performance

Target metrics (as specified in PRD):

- **LCP**: < 1.8s on 3G
- **Lighthouse Score**: ≥ 90 across all categories
- **Test Coverage**: ≥ 80% for UI components

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Optional: Analytics
NEXT_PUBLIC_GA_ID=your-ga-id

# Optional: Contact form endpoint
NEXT_PUBLIC_CONTACT_API=your-api-endpoint
```

## 📝 License

MIT License - feel free to use this portfolio template for your own projects!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using Next.js 14, TypeScript, and Framer Motion**
