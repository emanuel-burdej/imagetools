# Image Tools

**[emanuel-burdej.github.io/imagetools](https://emanuel-burdej.github.io/imagetools)**

Small browser apps for photos. Open a file, build a collage, compress images, download the result. No accounts and no server. Everything stays in your browser (including MozJPEG WASM vendored in the repo).

## What you get

- **Collage Maker:** pick how many photos (2 to 10), choose a layout, drop in images, pan/zoom each slot, drag to swap, resize gutters, then export JPEG. Use the download menu for **Download compressed** (stronger MozJPEG). Works on phone and desktop.
- **Compress Images:** TinyPNG-style drop zone and file list. JPEG/PNG/WebP in, MozJPEG out. No artificial count or size limits. Fully offline.

SK and EN. Dark and light mode. Theme and language are shared across apps.

## Screenshots

<p>
<img src="docs/screenshots/collage-maker-step1.png" alt="Step 1 photo count" width="200" />
&nbsp;
<img src="docs/screenshots/collage-maker-step2.png" alt="Step 2 layout" width="200" />
&nbsp;
<img src="docs/screenshots/collage-maker-step3.png" alt="Step 3 edit and export" width="200" />
</p>

## Structure

```
ImageTools/
  index.html
  collageMaker.html
  compressImages.html
  compress.js
  vendor/jsquash-jpeg/   # MozJPEG encoder (offline WASM); see NOTICE.md
  THIRD_PARTY.md
  docs/
    screenshots/
    examples/
  README.md
```

Plain HTML, CSS, and JavaScript. No build step. **Serve over `http(s)`** (required for MozJPEG WASM). Opening via `file://` falls back to weaker browser JPEG in Collage Maker; Compress Images needs HTTP.

## Privacy

- Photos are read only via the device file picker.
- Images are kept in memory as local object URLs / ImageData.
- Compression uses vendored MozJPEG WASM. No CDN and no upload.
- On iPhone/iPad, save opens the Share sheet so you can choose **Save Image** (Photos). Elsewhere it downloads the file.
- Nothing is uploaded. There is no backend and no analytics.

## Collage Maker gestures

| Action | How |
| --- | --- |
| Select a photo | 1× tap / click |
| Swap two photos | Drag one onto another |
| Replace a photo | 3× tap / click, then pick a new file |
| Zoom | Pinch (touch) or mouse wheel |
| Pan inside a slot | Drag within the selected photo |
| Resize slots | Select a photo, then drag a cell edge (notches mark the edges) |
| Previous step | In-app **Back**, or the browser / system back gesture |
| Export | **Download** (JPEG q92) or menu, then **Download compressed** (JPEG q75) |

On mobile, the system back gesture moves to the previous wizard step (1 leaves the page only from step 1).

## GitHub Pages

Live app: **[emanuel-burdej.github.io/imagetools](https://emanuel-burdej.github.io/imagetools)** · [Collage Maker](https://emanuel-burdej.github.io/imagetools/collageMaker.html) · [Compress Images](https://emanuel-burdej.github.io/imagetools/compressImages.html)

More detail: [docs/examples/README.md](docs/examples/README.md).

## Third-party software

Compression uses vendored open-source codecs. Attribution and licenses:

- **[THIRD_PARTY.md](THIRD_PARTY.md)** (summary)
- **[@jsquash/jpeg](https://github.com/jamsinclair/jSquash)** Apache 2.0 → [vendor/jsquash-jpeg/LICENSE](vendor/jsquash-jpeg/LICENSE)
- **MozJPEG / libjpeg-turbo** (BSD-style) → [vendor/jsquash-jpeg/codec/LICENSE.codec.md](vendor/jsquash-jpeg/codec/LICENSE.codec.md)
- Vendor note: [vendor/jsquash-jpeg/NOTICE.md](vendor/jsquash-jpeg/NOTICE.md)

Not affiliated with TinyPNG / TinyJPG.
