/* Black liquid glass. Optical equations preserved from AI风味指南 1.9.3.
 * Reuse in browsers or inject createCanvas from a Node canvas implementation.
 * Draw content after the surface so text and evidence retain exact colors.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BlackLiquidGlass = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
function browserCanvas(width, height) {
  if (typeof document === 'undefined') throw new Error('Pass createCanvas for Node rendering.');
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  return canvas;
}
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

/**
 * renderLiquidGlass({ width, height, radius, edgeWidth, backdrop,
 *   refraction, reflection, tint, exposure }) -> Canvas
 *
 * backdrop: a Canvas of the scene immediately beneath this panel, at panel size.
 * No backdrop uses #030303. Real backdrop pixels are sampled through the curved
 * edge; the center remains undistorted. The returned canvas is transparent
 * outside the rounded rectangle. All light added by the material is neutral.
 */
function renderLiquidGlass({
  width = 936,
  height = 534,
  radius = 42,
  edgeWidth = 15,
  backdrop = null,
  refraction = 10,
  reflection = 1,
  tint = 0.026,
  exposure = 1,
  createCanvas = browserCanvas,
} = {}) {
  width = Math.max(1, Math.round(width));
  height = Math.max(1, Math.round(height));
  radius = clamp(radius, 1, Math.min(width, height) / 2);
  edgeWidth = Math.max(2, edgeWidth);
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const result = ctx.createImageData(width, height);
  const dst = result.data;
  let source;
  if (backdrop) {
    const scene = createCanvas(width, height);
    const sctx = scene.getContext('2d');
    sctx.fillStyle = '#030303';
    sctx.fillRect(0, 0, width, height);
    sctx.drawImage(backdrop, 0, 0, width, height);
    source = sctx.getImageData(0, 0, width, height).data;
  }
  const sample = (sx, sy, c) => {
    if (!source) return 3;
    sx = clamp(sx, 0, width - 1); sy = clamp(sy, 0, height - 1);
    const x0 = Math.floor(sx), y0 = Math.floor(sy);
    const x1 = Math.min(width - 1, x0 + 1), y1 = Math.min(height - 1, y0 + 1);
    const fx = sx - x0, fy = sy - y0;
    const upper = source[(y0 * width + x0) * 4 + c] * (1 - fx) + source[(y0 * width + x1) * 4 + c] * fx;
    const lower = source[(y1 * width + x0) * 4 + c] * (1 - fx) + source[(y1 * width + x1) * 4 + c] * fx;
    return upper * (1 - fy) + lower * fy;
  };
  const hw = width / 2, hh = height / 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = x + 0.5 - hw, py = y + 0.5 - hh;
      const qx = Math.abs(px) - (hw - radius);
      const qy = Math.abs(py) - (hh - radius);
      const ax = Math.max(qx, 0), ay = Math.max(qy, 0);
      const curve = Math.hypot(ax, ay);
      const sd = curve + Math.min(Math.max(qx, qy), 0) - radius;
      const coverage = clamp(0.5 - sd);
      if (coverage === 0) continue;
      const d = Math.max(0, -sd);
      let ox, oy;
      if (curve > 1e-6) {
        ox = ax / curve * Math.sign(px); oy = ay / curve * Math.sign(py);
      } else if (qx > qy) {
        ox = Math.sign(px); oy = 0;
      } else {
        ox = 0; oy = Math.sign(py);
      }

      // A single convex lens profile smoothly joins a flat, clear center.
      const u = clamp(d / edgeWidth);
      const radial = Math.pow(1 - u, 1.7);
      const nz = Math.sqrt(Math.max(0, 1 - radial * radial));
      const fresnel = 0.035 + 0.965 * Math.pow(1 - nz, 3.1);
      const shift = refraction * radial * Math.sqrt(Math.max(0, 1 - radial));
      const sx = x - ox * shift, sy = y - oy * shift;

      // A localized softbox sweeps around the upper-left curve. Position falloff
      // keeps the straight runs from reading as a uniform outlined frame.
      const fx = x / width, fy = y / height;
      const softbox = Math.exp(-Math.pow((fx - 0.08) / 0.29, 2)
        - Math.pow((fy - 0.08) / 0.43, 2));
      const returnBox = Math.exp(-Math.pow((fx - 0.91) / 0.23, 2)
        - Math.pow((fy - 0.90) / 0.29, 2));
      const upperLight = Math.pow(Math.max(0, -0.66 * ox - 0.75 * oy), 1.7)
        * (0.055 + 0.945 * softbox);
      const returnLight = Math.pow(Math.max(0, 0.76 * ox + 0.65 * oy), 2.0)
        * (0.10 + 0.90 * returnBox);
      const perimeter = Math.exp(-Math.pow((d - 1.15) / 1.0, 2));
      const shoulderWidth = 3.2 + softbox * edgeWidth * 0.38
        + returnBox * edgeWidth * 0.23;
      const shoulder = Math.exp(-Math.pow((d - 2.4) / shoulderWidth, 2));
      const cavity = Math.exp(-Math.pow((d - 9.0) / 4.6, 2));
      const edgeLight = perimeter * (6 + 112 * upperLight + 60 * returnLight)
        + shoulder * (1 + 53 * upperLight + 25 * returnLight)
        + fresnel * (2 + 12 * upperLight + 5 * returnLight);
      const broadReflection = 2.7 * (1 - y / height)
        + 2.1 * Math.exp(-Math.pow((x / width + y / height - 0.55) / 0.9, 2));
      const neutral = (edgeLight + broadReflection) * reflection;
      const transmission = (1 - tint) * (1 - cavity * 0.12);
      const i = (y * width + x) * 4;
      for (let c = 0; c < 3; c++) {
        dst[i + c] = clamp((sample(sx, sy, c) * transmission + tint * 255 + neutral) * exposure, 0, 255);
      }
      dst[i + 3] = Math.round(coverage * 255);
    }
  }
  ctx.putImageData(result, 0, 0);
  return canvas;
}

return { renderLiquidGlass };
});
