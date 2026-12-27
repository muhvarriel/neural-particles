<p align="center">
  <img src="docs/assets/banner.svg" alt="Neural Particles Banner" width="100%" />
</p>

# Neural Particles

Interactive 3D particle system controlled by hand gestures via webcam using MediaPipe Hands, React Three Fiber, and Three.js.

![Next.js](https://img.shields.io/badge/Next.js-16.5-black)
![React](https://img.shields.io/badge/React-19.3-61dafb)
![Three.js](https://img.shields.io/badge/Three.js-0.188-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- Real-time hand tracking with MediaPipe Hands (`0.4.1675469240`, pinned with Subresource Integrity)
- 4,000–8,000 responsive GPU particles with additive blending and smooth morphing
- 4 mathematical 3D formations: **Heart**, **Sphere**, **Flower**, and **Spiral**
- Gesture controls for compression, explosive expansion, hue shifting, and shape switching
- Manual **ShapeDock** UI and **OrbitControls** fallback when no camera is available
- Static export build (`output: "export"` to `out/`) ready for any HTTPS static host

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `6.0.3`
- **3D Rendering:** Three.js `0.188.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`
- **Hand Tracking:** MediaPipe Hands `0.4.1675469240` (loaded via pinned jsDelivr CDN with SRI) + WebRTC `getUserMedia`
- **UI & Styling:** `lucide-react` `1.96.0` and custom CSS (`app/globals.css`)
- **Quality & Testing:** ESLint `9.39.5`, Prettier `3.10.3`, Node.js built-in `node:test`

## Prerequisites

- **Node.js** `20.9.0` or higher (recommended: `22.x` or `24.x`)
- A modern browser with **WebGL 2.0** support
- A webcam and **HTTPS** (or `localhost`) for hand tracking

## Getting Started

```bash
git clone https://github.com/muhvarriel/neural-particles.git
cd neural-particles
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and allow camera access when prompted. If camera access is unavailable or denied, the app displays a notice and you can switch shapes using the dock at the bottom.

## Scripts

| Command            | Description                                             |
| ------------------ | ------------------------------------------------------- |
| `npm run dev`      | Start the local Next.js development server              |
| `npm run build`    | Build the static production export into `out/`          |
| `npm start`        | Start the Next.js server                                |
| `npm test`         | Compile pure lib modules and run `node:test` unit tests |
| `npm run lint`     | Run ESLint                                              |
| `npm run format`   | Format all files with Prettier                          |
| `npx tsc --noEmit` | Run strict TypeScript type checking                     |

## Gesture & Manual Controls

Thresholds are defined in `app/lib/constants.ts`:

| Input                 | Action                       | Config                                                                      |
| --------------------- | ---------------------------- | --------------------------------------------------------------------------- |
| Pinch (thumb + index) | Compress or expand particles | `PINCH_MIN_DISTANCE: 0.02`, `PINCH_SCALE_FACTOR: 7`, `PINCH_MAX_VALUE: 1.5` |
| Open hand             | Explosive expansion          | Triggers when normalized pinch distance `> 0.95`                            |
| Hand horizontal (X)   | Shift particle color hue     | Continuous, smoothed with `HAND_X_LERP: 0.1`                                |
| Swipe left / right    | Previous / next shape        | `SWIPE_THRESHOLD: 0.06`, `SWIPE_COOLDOWN: 800ms`                            |
| ShapeDock click/tap   | Direct shape selection       | Always available (no camera needed)                                         |
| Drag (OrbitControls)  | Rotate 3D scene              | Vertical angle clamped; zoom and pan disabled                               |

## Responsive Defaults

Configured via `DEFAULT_CONFIGS` in `app/lib/constants.ts`:

| Breakpoint            | Particles | Particle Size | Camera Resolution | MediaPipe `modelComplexity` | Auto-Rotate |
| --------------------- | --------- | ------------- | ----------------- | --------------------------- | ----------- |
| Mobile (`< 768px`)    | `4000`    | `0.08`        | `480×360`         | `0`                         | Off         |
| Tablet (`768–1023px`) | `6000`    | `0.10`        | `640×480`         | `1`                         | On          |
| Desktop (`≥ 1024px`)  | `8000`    | `0.12`        | `640×480`         | `1`                         | On          |

## Project Structure

```text
neural-particles/
├── .github/workflows/ci.yml              # Lint, typecheck, format, test, and build CI
├── app/
│   ├── components/
│   │   ├── hand-tracking/
│   │   │   └── HandController.tsx        # MediaPipe Hands loader, webcam, gestures
│   │   ├── particles/
│   │   │   ├── ParticleCanvas.tsx        # R3F Canvas, fog, OrbitControls
│   │   │   └── ParticleSystem.tsx        # GPU BufferGeometry animation loop
│   │   ├── ui/
│   │   │   ├── GestureInstructions.tsx   # Desktop gesture hint panel
│   │   │   ├── Header.tsx                # Title and live tracking status
│   │   │   └── ShapeDock.tsx             # Shape selector buttons
│   │   └── ParticlePage.tsx              # Main state orchestrator
│   ├── hooks/
│   │   └── useWindowSize.ts              # SSR-safe viewport & responsive config hook
│   ├── lib/
│   │   ├── constants.ts                  # Types, thresholds, CDN URL + SRI hash
│   │   ├── gestureUtils.ts               # Pure distance, pinch, and shape-cycle helpers
│   │   ├── shapeGenerators.ts            # Parametric 3D shape generators
│   │   └── sharedState.ts                # Mutable hand-tracking state (no re-renders)
│   ├── globals.css                       # Global CSS variables and resets
│   ├── layout.tsx                        # Root layout, Outfit font, metadata
│   └── page.tsx                          # Entry page
├── docs/assets/                          # Logo variants (logo.svg, black, white) & banner.svg
├── tests/core.test.mjs                   # Unit tests for pure lib modules
├── eslint.config.mjs                     # ESLint flat config
├── next.config.ts                        # Static export config (out/)
├── package.json                          # Dependencies and scripts
└── tsconfig.json                         # TypeScript config
```

## Deployment

`next.config.ts` is configured with `output: "export"` and `distDir: "out"`. Run `npm run build` and deploy the generated `out/` directory to any HTTPS static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).

## Troubleshooting

- **Camera unavailable / denied:** Ensure the site is served over HTTPS or `localhost`, check browser camera permissions, and confirm no other app is locking the webcam. You can still switch shapes via the bottom dock.
- **Hand not detected:** Improve lighting, keep your palm facing the camera, and verify the status indicator in the top-left corner switches from `SEARCHING...` to `TRACKED`.
- **Low frame rate:** Close heavy tabs, enable hardware acceleration in your browser, or lower `particleCount` in `app/lib/constants.ts`.

## Contributing & Security

- Contributions: see [CONTRIBUTING.md](CONTRIBUTING.md).
- Vulnerability reports: see [SECURITY.md](SECURITY.md).

## License

MIT — see [LICENSE](LICENSE).
