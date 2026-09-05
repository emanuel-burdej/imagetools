/**
 * Local MozJPEG compression helpers.
 * Uses vendored @jsquash/jpeg (Apache 2.0) + MozJPEG WASM.
 * See THIRD_PARTY.md and vendor/jsquash-jpeg/NOTICE.md.
 * WASM loads from ./vendor/jsquash-jpeg/ (no network).
 */
import encode, { init as initJpeg } from "./vendor/jsquash-jpeg/encode.js";

export const DEFAULT_QUALITY = 75;
export const FULL_QUALITY = 92;

/** MozJPEG effort closer to TinyJPG (trellis + Huffman). */
const MOZJPEG_EFFORT = {
  baseline: false,
  arithmetic: false,
  progressive: true,
  optimize_coding: true,
  smoothing: 0,
  color_space: 3,
  quant_table: 3,
  trellis_multipass: true,
  trellis_opt_zero: true,
  trellis_opt_table: true,
  trellis_loops: 2,
  auto_subsample: true,
  chroma_subsample: 2,
  separate_chroma_quality: false,
};

/** Max mean absolute RGB error (0 to 255) vs original. Slightly stricter than Tiny-aggressive. */
const TINY_MAX_MAE = 2.8;

let readyPromise = null;

export function ensureCompressReady() {
  if (!readyPromise) readyPromise = initJpeg();
  return readyPromise;
}

export function isIOS() {
  const ua = navigator.userAgent || "";
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}

export function canShareFiles(files) {
  try {
    return !!(navigator.share && navigator.canShare && navigator.canShare({ files }));
  } catch (_) {
    return false;
  }
}

/** Prefer Share sheet on iOS so user can tap Save Image → Photos. */
export function preferShareSave() {
  if (!isIOS()) return false;
  try {
    const probe = new File([new Uint8Array([0xff, 0xd8, 0xff])], "t.jpg", { type: "image/jpeg" });
    return canShareFiles([probe]);
  } catch (_) {
    return false;
  }
}

export async function fileToImageData(file, options = {}) {
  const scaleX = clampScale(options.scaleX != null ? options.scaleX : options.scale);
  const scaleY = clampScale(options.scaleY != null ? options.scaleY : options.scale);
  const bitmap = await createImageBitmap(file);
  try {
    const width = Math.max(1, Math.round(bitmap.width * scaleX));
    const height = Math.max(1, Math.round(bitmap.height * scaleY));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);
    return ctx.getImageData(0, 0, width, height);
  } finally {
    bitmap.close();
  }
}

function clampScale(scale) {
  const n = Number(scale);
  if (!Number.isFinite(n) || n <= 0) return 1;
  return Math.min(4, Math.max(0.1, n));
}

async function blobToImageData(blob) {
  const bitmap = await createImageBitmap(blob);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(bitmap, 0, 0);
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
  } finally {
    bitmap.close();
  }
}

function sampleMae(a, b) {
  const da = a.data;
  const db = b.data;
  const len = Math.min(da.length, db.length);
  let sum = 0;
  let n = 0;
  // Sample ~1/32 of pixels for speed
  for (let i = 0; i < len; i += 128) {
    sum += Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]);
    n += 3;
  }
  return n ? sum / n : 0;
}

async function encodeAtQuality(imageData, quality) {
  const buffer = await encode(imageData, {
    ...MOZJPEG_EFFORT,
    quality,
    chroma_quality: quality,
  });
  return new Blob([buffer], { type: "image/jpeg" });
}

/**
 * TinyJPG-like: MozJPEG trellis + binary-search lowest quality under MAE budget.
 */
async function encodeTinyLike(imageData, maxQuality = DEFAULT_QUALITY) {
  const hiStart = Math.min(85, Math.max(DEFAULT_QUALITY, maxQuality));
  let lo = 68;
  let hi = hiStart;
  let best = null;

  while (lo <= hi) {
    const q = (lo + hi) >> 1;
    const blob = await encodeAtQuality(imageData, q);
    const mae = sampleMae(imageData, await blobToImageData(blob));
    if (mae <= TINY_MAX_MAE) {
      best = blob;
      hi = q - 1;
    } else {
      lo = q + 1;
    }
  }

  if (!best) best = await encodeAtQuality(imageData, hiStart);
  return best;
}

export async function imageDataToJpegBlob(imageData, quality = DEFAULT_QUALITY, options = {}) {
  await ensureCompressReady();
  const mode = options.mode || (quality >= 90 ? "full" : "tiny");

  if (mode === "full") {
    return encodeAtQuality(imageData, quality);
  }

  return encodeTinyLike(imageData, quality);
}

export async function compressImageFile(file, quality = DEFAULT_QUALITY, options = {}) {
  const scaleX = clampScale(options.scaleX != null ? options.scaleX : options.scale);
  const scaleY = clampScale(options.scaleY != null ? options.scaleY : options.scale);
  const imageData = await fileToImageData(file, { scaleX, scaleY });
  const originalBytes = file.size || 0;
  const encoded = await imageDataToJpegBlob(imageData, quality, { mode: "tiny" });
  // Never ship a larger file: keep the original bytes as-is.
  if (!originalBytes || encoded.size >= originalBytes) {
    return {
      blob: file,
      width: imageData.width,
      height: imageData.height,
      originalBytes,
      compressedBytes: originalBytes,
      keptOriginal: true,
      scaleX,
      scaleY,
      scale: scaleX,
    };
  }
  return {
    blob: encoded,
    width: imageData.width,
    height: imageData.height,
    originalBytes,
    compressedBytes: encoded.size,
    keptOriginal: false,
    scaleX,
    scaleY,
    scale: scaleX,
  };
}

export async function canvasToJpegBlob(canvas, quality = DEFAULT_QUALITY, options = {}) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const mode = options.mode || (quality >= 90 ? "full" : "tiny");
  return imageDataToJpegBlob(imageData, quality, { mode });
}

function triggerDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}

/**
 * Save one image. On iPhone/iPad uses Share → Save Image (Photos).
 * Elsewhere triggers a file download.
 * @returns {'shared'|'downloaded'|'aborted'}
 */
export async function saveImageBlob(blob, fileName) {
  const type = blob.type || "image/jpeg";
  const name = fileName || "image.jpg";
  const file = new File([blob], name, { type });

  if (preferShareSave() && canShareFiles([file])) {
    try {
      await navigator.share({ files: [file] });
      return "shared";
    } catch (err) {
      if (err && err.name === "AbortError") return "aborted";
    }
  }

  triggerDownload(blob, name);
  return "downloaded";
}

/**
 * Save many images. On iOS tries multi-file share; else sequential downloads.
 */
export async function saveImageBlobs(items) {
  const files = items.map(({ blob, fileName }) =>
    new File([blob], fileName, { type: blob.type || "image/jpeg" })
  );

  if (preferShareSave() && canShareFiles(files)) {
    try {
      await navigator.share({ files });
      return "shared";
    } catch (err) {
      if (err && err.name === "AbortError") return "aborted";
    }
  }

  for (const item of items) {
    triggerDownload(item.blob, item.fileName);
    await new Promise((r) => setTimeout(r, 180));
  }
  return "downloaded";
}

export function jpegNameFrom(originalName) {
  const base = String(originalName || "image").replace(/\.[^.]+$/, "");
  return (base || "image") + ".jpg";
}
