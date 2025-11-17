# Base Mini App - Coming Soon

A beautiful "Coming Soon" page for Base blockchain applications, built with Next.js and shadcn/ui.

## Features

- 🎨 Modern UI with shadcn/ui components
- ⚡ Built with Next.js 15 and React 19
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive design
- 🌊 Base blockchain themed (blue gradient design)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tech Stack

- **Framework**: Next.js 15
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

## Project Structure

```
/app
  ├── layout.tsx       # Root layout with metadata
  ├── page.tsx         # Coming soon page
  └── globals.css      # Global styles
/components
  └── ui
      └── card.tsx     # shadcn card component
/lib
  └── utils.ts         # Utility functions
```

## Customization

The coming soon page can be customized by editing `app/page.tsx`. The design uses Base's blue color scheme and includes:

- Animated lightning bolt icon
- Gradient backgrounds
- Card-based layout
- Responsive design

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
