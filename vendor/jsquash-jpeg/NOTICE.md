# Vendored: @jsquash/jpeg (encode)

This directory contains a **subset** of [@jsquash/jpeg](https://www.npmjs.com/package/@jsquash/jpeg) v1.6.0 used by Image Tools for offline MozJPEG encoding.

Included:

- `encode.js`, `meta.js`, `utils.js`
- `codec/enc/mozjpeg_enc.js` + `mozjpeg_enc.wasm`
- `codec/enc/mozjpeg_enc_wasm.js` — same WASM bytes embedded as base64 so the encoder initializes **without a network fetch**

Image Tools loads the codec only from these local files (no CDN). Photos never leave the browser.

## Upstream

- Package: https://github.com/jamsinclair/jSquash
- Derived from: https://github.com/GoogleChromeLabs/squoosh
- Codec: https://github.com/mozilla/mozjpeg
