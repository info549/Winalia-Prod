# Winalia Frontend

Modern sports betting platform built with Next.js 15, React 19, and a cutting-edge tech stack.

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 15 (React 19) + SSR/SSG + RSC | SEO, fast dashboards, PWA-ready |
| **Styling** | TailwindCSS + DaisyUI | Rapid, responsive, consistent UI |
| **Animation** | Framer Motion | Lightweight animations |
| **Type Safety** | TypeScript | End-to-end type safety |
| **Validation** | Zod | Runtime validation |
| **Forms** | React Hook Form + Zod Resolver | Secure form handling |
| **Testing** | Playwright | E2E testing (wager → match → payout) |
| **PWA** | next-pwa + Service Worker | Mobile app-like experience |

## Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Winalia Frontend"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run test:e2e:ui` - Run Playwright tests with UI

## Project Structure

```
Winalia Frontend/
├── public/                 # Static assets
│   ├── icons/             # PWA icons
│   ├── manifest.json      # PWA manifest
│   └── robots.txt         # SEO robots file
├── src/
│   ├── app/               # Next.js 15 App Router
│   │   ├── layout.tsx     # Root layout
│   │   ├── page.tsx       # Homepage
│   │   └── globals.css    # Global styles
│   ├── components/        # React components
│   │   ├── forms/         # Form components
│   │   └── providers/     # Context providers
│   ├── lib/               # Utility functions
│   │   ├── utils.ts       # Helper utilities
│   │   └── validations/   # Zod schemas
│   ├── types/             # TypeScript types
│   └── hooks/             # Custom React hooks
├── tests/
│   └── e2e/               # Playwright E2E tests
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── playwright.config.ts   # Playwright configuration
```

## Features

### Implemented
- **Modern UI** - Beautiful, responsive design with TailwindCSS + DaisyUI
- **Dark Mode** - Theme switching with next-themes
- **PWA Support** - Installable as mobile/desktop app
- **Type Safety** - Full TypeScript coverage
- **Form Validation** - Zod schemas with React Hook Form
- **Animations** - Smooth transitions with Framer Motion
- **E2E Testing** - Comprehensive Playwright test suite

### Core Flows
1. **Wager Flow** - Place bets on matches with validation
2. **Match Flow** - Browse and view match details
3. **Payout Flow** - Track winnings and payouts

## Testing

### E2E Tests with Playwright

Run all tests:
```bash
npm run test:e2e
```

Run tests in UI mode:
```bash
npm run test:e2e:ui
```

Test specific flows:
- Wager placement and validation
- Match browsing and details
- Payout calculations and history

## Security

- **Form Validation** - Client-side and server-side validation with Zod
- **Type Safety** - TypeScript prevents runtime errors
- **Secure Forms** - React Hook Form with proper sanitization
- **Environment Variables** - Sensitive data in `.env.local`

## PWA Features

- **Offline Support** - Service worker caching
- **Install Prompt** - Add to home screen
- **App-like Experience** - Standalone mode
- **Optimized Assets** - Cached fonts, images, and static files

## Performance

- **SSR/SSG** - Server-side rendering and static generation
- **Code Splitting** - Automatic route-based splitting
- **Image Optimization** - Next.js Image component
- **Font Optimization** - Automatic font optimization
- **Bundle Analysis** - Optimized package imports

## Deployment

### Vercel (Recommended)

Vercel provides the best experience for Next.js applications with zero configuration.

#### Option 1: Deploy via Git (Recommended)
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Vercel will auto-detect Next.js and deploy

#### Option 2: Deploy via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Environment Variables
Add these in Vercel Dashboard → Settings → Environment Variables:
- `NEXT_PUBLIC_APP_URL` - Your production URL
- `NEXT_PUBLIC_API_URL` - Your API endpoint
- Any other variables from `.env.example`

### Other Platforms
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review Playwright test examples

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React 19 Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [DaisyUI Components](https://daisyui.com/components)
- [Framer Motion](https://www.framer.com/motion)
- [Playwright Testing](https://playwright.dev)
- [Zod Validation](https://zod.dev)

---

Built with ❤️ for the Winalia platform