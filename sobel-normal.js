/**
 * Client-side Sobel / Scharr heightmap-to-normal-map converter
 * Supports OpenGL (+Y) and DirectX (-Y) tangent-space conventions.
 */
export function heightToNormalRGB(heightGrid, width, height, { strength = 2.0, format = 'opengl' } = {}) {
  const out = new Uint8ClampedArray(width * height * 4);
  const sample = (x, y) => {
    const cx = (x + width) % width;
    const cy = (y + height) % height;
    return heightGrid[cy * width + cx];
  };
  const ySign = format === 'directx' ? -1 : 1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const tl = sample(x - 1, y - 1), t = sample(x, y - 1), tr = sample(x + 1, y - 1);
      const l  = sample(x - 1, y),                           r  = sample(x + 1, y);
      const bl = sample(x - 1, y + 1), b = sample(x, y + 1), br = sample(x + 1, y + 1);
      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);
      const nx = -dx * strength;
      const ny = -dy * strength * ySign;
      const nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1;
      const idx = (y * width + x) * 4;
      out[idx]     = Math.round(((nx / len) * 0.5 + 0.5) * 255);
      out[idx + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
      out[idx + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255);
      out[idx + 3] = 255;
    }
  }
  return out;
}

export function flipGreenChannel(rgba) {
  const out = new Uint8ClampedArray(rgba);
  for (let i = 1; i < out.length; i += 4) out[i] = 255 - out[i];
  return out;
}
