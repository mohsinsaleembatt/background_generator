# Background Generator

Generate CSS linear gradients with a live preview. Pick two colors (or randomize them), then copy the CSS or Tailwind class.

The main app lives in [`web/`](web/) — a **Next.js** (App Router) project with **React**, **JavaScript**, and **Tailwind CSS**.

## Features

- Two color pickers with live hex display
- Direction buttons: **To right**, **To left**, **To top**, **To bottom**
- Full-page and preview gradient updates as you change colors
- **Randomize** for two random hex colors
- **Generated CSS** output with Copy
- **Tailwind class** output with Copy  
  Example: `bg-[linear-gradient(to_right,#ff0000,#0000ff)]`

## Quick start

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Docs: [http://localhost:3000/docs](http://localhost:3000/docs).

### Other scripts

```bash
cd web
npm run build   # production build
npm run start   # run production server
npm run lint    # ESLint
```

## GitHub Pages

The site deploys from the `main` branch using GitHub Actions:

- App: <https://mohsinsaleembatt.github.io/background_generator/>
- Docs: <https://mohsinsaleembatt.github.io/background_generator/docs/>

To enable deployment, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Each push to `main` builds the static site and deploys it.

## Project structure

```text
background_generator/
  web/                       # Next.js app
    app/
      layout.js
      page.js
      docs/page.js            # /docs route
      globals.css
    components/
      BackgroundGenerator.jsx   # main client UI + state
      ColorPickerField.jsx
      GradientControls.jsx
      GradientDirectionButtons.jsx
      GradientPreview.jsx
      CssOutputPanel.jsx         # CSS + Tailwind outputs
    lib/
      gradient.js                # CSS / Tailwind helpers, random colors
```

## Stack

- Next.js (App Router)
- React
- JavaScript
- Tailwind CSS

## Built with

This project was created and developed using the [Cursor CLI](https://cursor.com/docs/cli/overview) (`agent`).
