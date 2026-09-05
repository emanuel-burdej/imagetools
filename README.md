# Image Tools

**[emanuel-burdej.github.io/imagetools](https://emanuel-burdej.github.io/imagetools)**

Small browser apps for photos. Open a file, build a collage, download the result. No accounts, no server — everything stays in your browser.

## What you get

- **Collage Maker** — pick how many photos (2–10), choose a layout, drop in images, pan/zoom each slot, drag to swap, resize gutters, then export a PNG. Works on phone and desktop.

SK and EN. Dark and light mode. Theme and language are shared across apps.

## Screenshots

<p>
<img src="docs/screenshots/collage-maker-step1.png" alt="Step 1 — photo count" width="200" />
&nbsp;
<img src="docs/screenshots/collage-maker-step2.png" alt="Step 2 — layout" width="200" />
&nbsp;
<img src="docs/screenshots/collage-maker-step3.png" alt="Step 3 — edit &amp; export" width="200" />
</p>

## Structure

```
ImageTools/
  index.html
  collageMaker.html
  docs/
    screenshots/
    examples/
  README.md
```

Plain HTML, CSS, and JavaScript. No build step. Open either file in a browser, or use the GitHub Pages link above.

## Quick start

1. Clone or download this repo.
2. Open `index.html` or `collageMaker.html` in a browser  
   (or run a static server, e.g. `python3 -m http.server` from this folder).
3. On mobile, add the page to your home screen if you want an app-like shortcut.

## Privacy

- Photos are read only via the device file picker.
- Images are kept in memory as local object URLs.
- Export is rendered on a canvas in the browser and downloaded as PNG.
- Nothing is uploaded. There is no backend and no analytics.

## Collage Maker — gestures

| Action | How |
| --- | --- |
| Select a photo | 1× tap / click |
| Swap two photos | Drag one onto another |
| Replace a photo | 3× tap / click → pick a new file |
| Zoom | Pinch (touch) or mouse wheel |
| Pan inside a slot | Drag within the selected photo |
| Resize slots | Select a photo, then drag a cell edge (notches mark the edges) |
| Previous step | In-app **Back**, or the browser / system back gesture |

On mobile, the system back gesture moves to the previous wizard step (1 → leave the page only from step 1).

## GitHub Pages

Live app: **[emanuel-burdej.github.io/imagetools](https://emanuel-burdej.github.io/imagetools)** · Collage Maker: […/collageMaker.html](https://emanuel-burdej.github.io/imagetools/collageMaker.html)

More detail: [docs/examples/README.md](docs/examples/README.md).
