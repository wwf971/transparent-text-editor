# Transparent Text Editor

A simple text editor with transparent background.

Due to Electron limitations with transparent, frameless windows, some features that are usually system default behavior are implemented manually:

- The header bar is implemented manullay at `./src/Header.jsx`, which simulates system native features such as dragging to move window, and control buttons(minimize/maximize/close)

- Window drag/resize uses custom hit areas near window borders, to support resizing window by dragging window edges.

## Dev

```bash
pnpm run dev
```

## Build

single-file executable:
```bash
pnpm run build:single:all    # both platforms
pnpm run build:single:win    # windows only
pnpm run build:single:mac    # mac only
```

folder with executable:
```bash
pnpm run build:all    # both platforms
pnpm run build:win    # windows only
pnpm run build:mac    # mac only
```

build output:
- single executable: `build-single/`
- multi-file executable: `build/win/`, `build/mac/`

The frontend relies on [@wwf971/react-comp-misc](https://github.com/wwf971/react-comp-misc) for some general-purpose React components.

## Use Cases

I use it to display lyric text over mv video.