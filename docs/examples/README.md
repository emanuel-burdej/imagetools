# Examples & usage

How to run Image Tools locally, use Collage Maker, and publish to GitHub Pages. Style mirrors [FinanceTools](https://github.com/) — plain static files, no build.

## Open locally

```bash
cd ImageTools
# optional static server (needed if you ever add modules; fine for file:// too)
python3 -m http.server 8080
```

Then visit `http://localhost:8080/` or `http://localhost:8080/collageMaker.html`.

You can also double-click `index.html` / `collageMaker.html` — everything is client-side.

## Collage Maker flow

### 1. Photo count

Choose **2–10**. The app jumps straight to layouts (no Next button).

### 2. Layout

Tap a template preview. Editor opens immediately.

### 3. Edit

1. **Add photos** — use the overlay / **Add photos** when slots are empty, or tap an empty slot. Multi-select fills empty slots in order.
2. **Select** — single tap highlights the slot (frame + edge notches).
3. **Pan / zoom** — drag inside the photo; pinch or mouse wheel to zoom (including zoom out).
4. **Swap** — drag one filled photo onto another.
5. **Replace** — triple-tap a filled photo and pick a new image.
6. **Resize layout** — with a photo selected, drag near a notch / shared edge; neighboring slots adapt.
7. **Download** — exports a square PNG from an on-device canvas.

**Back** (button or mobile system back) returns to the previous step.

### Example: 4-photo 2×2

1. Open `collageMaker.html`.
2. Tap **4**.
3. Tap the first layout (equal 2×2).
4. Tap **Add photos** and select four images.
5. Drag to rearrange; pinch to reframe faces.
6. Tap **Download**.

### Example: hero + side strip

1. Tap **4**.
2. Choose the tall-left + three-right template.
3. Put the main photo in the large slot; use wheel/pinch so the subject sits in frame.
4. Export.

## Preferences

Stored in `localStorage` (same keys as the hub):

| Key | Values |
| --- | --- |
| `imagetools-lang` | `sk` \| `en` |
| `imagetools-theme` | `light` \| `dark` |

## Publish to GitHub

```bash
cd ImageTools
git init
git add .
git commit -m "Add Image Tools — Collage Maker"
git branch -M main
git remote add origin git@github.com:<USER>/<REPO>.git
git push -u origin main
```

Enable **GitHub Pages** from the repo root. Link the live site from the root `README.md` the same way FinanceTools does.

### Suggested `.gitignore`

```
.DS_Store
*.log
.idea/
.vscode/
```

## File map

| File | Role |
| --- | --- |
| `index.html` | App hub (Image Tools) |
| `collageMaker.html` | Collage Maker (single-file app) |
| `docs/screenshots/` | README screenshots |
| `docs/examples/` | This guide |

## Notes for contributors

- Keep the app **offline-capable** and free of CDN scripts for core features.
- Prefer device gestures over extra chrome (sliders, mode toggles).
- Wizard history uses `history.pushState` / `popstate` so mobile back stays inside the flow.
