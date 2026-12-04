# Atelier Maren — Bespoke Modern Furniture & Architectural Joinery

A static editorial showcase for **Atelier Maren**, featuring solid Burma teak, Roman travertine, and Belgian bouclé furniture crafted to order with traditional mortise-and-tenon joinery.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Export)
- **UI & Styling:** React 19, Tailwind CSS v4, Framer Motion, Lucide React
- **Language:** TypeScript
- **Hosting:** Cloudflare Pages (static export to `out/`)

## Features

- Editorial hero section and category bento grid
- Interactive furniture catalog with quick-view drawer
- Craftsmanship parallax showcase
- Responsive navigation, mobile sticky bar, and toast notifications
- Production security headers configured via [`public/_headers`](public/_headers)

## Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- `npm`

## Local Installation & Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Jprakash57/AtelierFurnitures.git
   cd AtelierFurnitures
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Builds the static production site into `out/` |
| `npm run lint` | Runs ESLint across the project |
| `npx tsc --noEmit` | Runs TypeScript type checking |

## Previewing the Production Build Locally

Because the project uses `output: "export"` in [`next.config.ts`](next.config.ts), `npm run build` generates static files in `out/` rather than starting a server. To preview the production build locally:

```bash
npm run build
npx serve out
```

## Deploying to Cloudflare Pages

1. Push your changes to GitHub.
2. In **Cloudflare Pages**, create a new project connected to your repository.
3. Configure the build settings:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Security headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are automatically applied from [`public/_headers`](public/_headers).
