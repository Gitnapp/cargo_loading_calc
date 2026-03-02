# Cargo Loading Calculator

A fast, browser-based tool for optimizing 3D cargo packing. Given a box and an item, it finds the maximum number of items that fit — accounting for all possible orientations and both volume and weight constraints.

**Live demo:** https://github.com/Gitnapp/cargo-loading-calc

---

## Features

- **6-orientation testing** — evaluates every valid 3D rotation of the item
- **Dual-constraint optimization** — respects both volume and weight limits simultaneously
- **Axis-by-axis breakdown** — shows exactly how many items stack along X, Y, and Z
- **Limiting factor detection** — tells you whether weight or volume is the bottleneck
- **Real-time results** — recalculates instantly as you type
- **Responsive layout** — works on desktop and mobile

---

## Screenshot

> Input your box dimensions, weight limit, item dimensions, and item weight. Results appear immediately on the right.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm / bun

### Install & Run

```bash
git clone https://github.com/Gitnapp/cargo-loading-calc.git
cd cargo-loading-calc
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## How It Works

The calculator runs a brute-force search across all feasible packing configurations:

1. **Generate orientations** — produces all 6 permutations of the item's `[L, W, H]` dimensions
2. **Enumerate arrangements** — for each orientation, iterates through every possible count on each axis (X, Y, Z)
3. **Check constraints** — discards any arrangement that exceeds the box dimensions or the maximum weight
4. **Select optimum** — returns the arrangement with the highest item count

```
Items per axis:  nx = floor(boxL / itemL)
                 ny = floor(boxW / itemW)
                 nz = floor(boxH / itemH)

Total items:     n  = nx × ny × nz   (subject to weight limit)
```

The result includes the optimal orientation, the axis-by-axis breakdown, total volume used, total weight, and which constraint (weight or volume) was binding.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Styling | Tailwind CSS v4 |
| Language | TypeScript 5 |
| Fonts | Geist Sans / Geist Mono |
| Linting | ESLint 9 |

---

## Project Structure

```
cargo-loading-calc/
├── src/
│   └── app/
│       ├── layout.tsx      # Root layout, metadata, fonts
│       ├── page.tsx        # Calculator UI and packing algorithm
│       └── globals.css     # Tailwind base styles and theme tokens
├── public/                 # Static assets
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## Data Model

```typescript
type Dimensions = [number, number, number]; // [L, W, H] in mm

interface PackingResult {
  maxItems: number;
  orientation: Dimensions | null;    // Item dimensions in optimal rotation
  arrangement: Dimensions | null;    // [nx, ny, nz] items per axis
  boxSize: Dimensions | null;        // Actual space consumed in the box
  volume: number | null;             // Used volume in mm³
  totalPcs: number | null;
  totalWeight: number | null;        // Total weight in grams
  limitingFactor: "weight" | "volume" | null;
}
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Deployment

This project deploys to [Vercel](https://vercel.com) with zero configuration:

```bash
npx vercel
```

Or connect the GitHub repository in the Vercel dashboard for automatic deployments on every push.

---

## License

MIT
