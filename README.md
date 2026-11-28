# aeriel@arch-ai — Interactive Linux Terminal Portfolio

Personal portfolio for **Aeriel Nathen** (AI Research Engineer & Data Scientist), built with React 19, Vite 6, Tailwind CSS 3, and Framer Motion as an edge-to-edge `tmux` / `lazygit` / `ranger` workstation.

## Features
- **Split-Pane `tmux` Layout**: Overview (`neofetch` + live RGB/ASCII portrait toggle) paired with `/proc/ai-env` stack manifest and verified production benchmarks.
- **Interactive Virtual Shell (`src/data/virtualFs.js`)**: Working `ls`, `cd`, `pwd`, `tree`, `cat`, `open`, `grep`, `journalctl`, `git log`, `vit`, `theme`, `printcv`, `history`, and Tab autocomplete synced with URL hash routing.
- **4-Stage Vision Transformer Diagram**: Interactive architecture walkthrough for the masked Proposed Computer Vision Model (`~9.60M` Tiny).
- **Chronological Devlog & Public-Safe CV**: Searchable 2025–2026 milestones (`lazygit` split) plus an A4 print-ready masked CV (`@media print`).
- **Dark Terminal Themes**: `carbon` (default), `mono`, and `tty` persisted in `localStorage` with WCAG AA contrast and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```
