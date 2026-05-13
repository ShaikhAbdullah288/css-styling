# CSS Animation Studio

A professional, dark-themed CSS animation editor. Build, preview, and export CSS `@keyframes` animations visually.

## Features

- **12 built-in presets** — Spin, Bounce, Fade, Pulse, Slide, Shake, Flip, Zoom, Wobble, Float, Skew, Rubber Band
- **Visual timeline** — Drag keyframe handles, click to add new keyframes at any offset
- **Live preview** — See animation playing in real-time on the canvas
- **Full property editor** — Transform (translate, rotate, scale, skew), style (colors, border-radius), and animation settings
- **CodeMirror output** — Live CSS with syntax highlighting; copy or download
- **Shapes** — Rect, Circle, Triangle, Diamond, Star
- **Playback speed** — 0.25×, 0.5×, 1×, 2×
- **Export** — Copy CSS, download `.css` file, export `.json`
- **Undo/Redo** — Ctrl+Z / Ctrl+Y

## Folder Structure

```
src/
├── components/
│   ├── canvas/         Canvas.jsx
│   ├── code/           CodePanel.jsx
│   ├── layout/         TopBar.jsx, Sidebar.jsx
│   ├── properties/     PropertyPanel.jsx
│   └── timeline/       Timeline.jsx
├── hooks/              useAnimation.js
├── store/              animationStore.js (Zustand + Immer)
├── styles/             globals.css
├── utils/              cssGenerator.js, easings.js, exporters.js, presets.js
├── App.jsx
└── main.jsx
```

## Setup

```bash
# 1. Clone or unzip the project
cd css-animation-studio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

| Package | Purpose |
|---|---|
| React 18 + Vite | UI framework + build tool |
| Zustand + Immer | State management |
| react-colorful | Color picker |
| @uiw/react-codemirror | CSS code editor |
| lucide-react | Icons |
| sonner | Toast notifications |
| Tailwind CSS | Utility CSS (base reset + utilities) |

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + Z` | Undo |
| `Ctrl/Cmd + Y` | Redo |
