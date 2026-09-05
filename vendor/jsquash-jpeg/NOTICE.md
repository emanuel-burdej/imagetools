# Vendored: @jsquash/jpeg (encode)

This directory contains a **subset** of [@jsquash/jpeg](https://www.npmjs.com/package/@jsquash/jpeg) v1.6.0 used by Image Tools for offline MozJPEG encoding.

## Included

- `encode.js`, `meta.js`, `utils.js`
- `codec/enc/mozjpeg_enc.js` + `mozjpeg_enc.wasm`
- Upstream `LICENSE` (Apache 2.0)
- `codec/LICENSE.codec.md` (MozJPEG / libjpeg-turbo notices)

## Not included

- JPEG decode path (`decode.js`, `codec/dec/`)
- npm packaging files beyond what encoding needs

## Upstream

- Package: https://github.com/jamsinclair/jSquash
- Derived from: https://github.com/GoogleChromeLabs/squoosh
- Codec: https://github.com/mozilla/mozjpeg

Do not remove the LICENSE files when updating this vendor tree.
