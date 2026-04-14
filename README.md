# Screen Annotator

A frontend-only screen sharing + real-time canvas annotation tool built with React, Redux Toolkit, Redux-Saga, Webpack, Babel, and SCSS.

## Setup

```bash
npm install
npm start      # dev server at http://localhost:3000
npm run build  # production build → /dist
```

## Features

- **Screen sharing** via `MediaDevices.getDisplayMedia()`
- **Annotation tools**: Pen, Highlighter, Eraser
- **Controls**: Color picker, stroke width slider
- **Undo / Redo**
- **Export** annotated frame as PNG
- **Keyboard shortcuts**: `A` toggle, `P/H/E` tools, `Ctrl+Z/Y`

## Canvas Layering & Scaling

Two layers are stacked absolutely inside the screen view container:

1. `<video>` — renders the live screen stream via `srcObject`
2. `<canvas>` — transparent overlay; `pointer-events` toggled by annotation mode

On resize, a `ResizeObserver` fires: the current canvas bitmap is copied to an offscreen canvas, the main canvas dimensions are updated to match the container, and the offscreen copy is drawn back — preserving all annotations without distortion.

Drawing coordinates are scaled using `getBoundingClientRect()` + the ratio of `canvas.width / rect.width` so strokes always align regardless of CSS display size.

## Design

UI colors and visual language are inspired by getgenea.com, adapted into a lighter, canvas-first theme, featuring a soft blue-tinted background (#f0f6ff), clean white surfaces, subtle blue borders, and a refined text hierarchy with deep navy tones. Primary interactions are driven by a vibrant blue (#1a7fff → #0069ff on hover), with minimal, purposeful use of semantic colors to keep the annotation canvas as the visual focal point.

All SVG icons are centralised in `src/helpers/icons.jsx` as named React components, keeping component files clean and icons reusable across the codebase.

## Architectural Decisions

| Decision | Rationale |
| --- | --- |
| `@reduxjs/toolkit` | Replaces boilerplate reducers/actions; `createSlice` co-locates logic cleanly |
| Redux-Saga for media | `getDisplayMedia` is async and can be cancelled (e.g. native stop button fires a `track.ended` event); sagas model this race naturally |
| Canvas snapshot history | Storing `canvas.toDataURL()` per stroke enables undo/redo without replaying all strokes; capped at 30 snapshots |
| `window.__canvasActions` bridge | `useCanvas` lives only in `AnnotationCanvas` (owns the real DOM ref); Toolbar reads actions via `window.__canvasActions` — avoids Context boilerplate while keeping a single hook instance |
| SCSS with `@use` | Variables, nesting, and `@use` scoping keep styles maintainable without CSS-in-JS overhead |
| Single `useCanvas` hook | Encapsulates all drawing logic (points, snapshot, undo/redo restore) away from component rendering |
| Centralised icons | All SVGs in `src/components/icons.jsx` as named exports — zero inline SVG clutter in components |