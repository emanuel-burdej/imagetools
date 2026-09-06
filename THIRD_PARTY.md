# Third-party notices

Image Tools vendors the following open-source components. Full license texts are kept next to the code under `vendor/`.

## @jsquash/jpeg (encode path only)

| | |
| --- | --- |
| **Project** | [@jsquash/jpeg](https://github.com/jamsinclair/jSquash) |
| **Used for** | Browser JPEG encoding via WebAssembly |
| **Version** | 1.6.0 (encode + MozJPEG encoder WASM) |
| **License** | Apache License 2.0 |
| **License file** | [vendor/jsquash-jpeg/LICENSE](vendor/jsquash-jpeg/LICENSE) |
| **Copyright** | Copyright 2020 Google Inc.; package maintained by Jamie Sinclair / jSquash |

Codecs and supporting code are derived from [Squoosh](https://github.com/GoogleChromeLabs/squoosh) (GoogleChromeLabs).

## MozJPEG / libjpeg-turbo (WASM codec)

| | |
| --- | --- |
| **Project** | [MozJPEG](https://github.com/mozilla/mozjpeg) (via Squoosh / jSquash WASM build) |
| **Used for** | JPEG compression algorithm (WASM, also embedded as `mozjpeg_enc_wasm.js`) |
| **License** | IJG + Modified BSD + zlib (libjpeg-turbo style) |
| **License file** | [vendor/jsquash-jpeg/codec/LICENSE.codec.md](vendor/jsquash-jpeg/codec/LICENSE.codec.md) |

## Not used / not affiliated

Image Tools is **not** affiliated with TinyPNG, TinyJPG, or Voormedia. Those names appear only as informal UX comparisons in docs. Their proprietary services and trademarks are not included in this repository.
