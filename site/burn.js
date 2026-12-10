// Draws a cut-out on a canvas; burn() eats it away along fbm noise from the feet up, leaving a silhouette of static
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fields = {};
function field(W, H) {
  // one noise field per canvas size, built once and reused by every portrait
  if (fields[W + 'x' + H]) return fields[W + 'x' + H];
  const grid = (n, m) => Float32Array.from({ length: (n + 1) * (m + 1) }, Math.random);
  const oct = [[5, 6, .55], [12, 15, .3], [28, 35, .15]].map(([n, m, w]) => [grid(n, m), n, m, w]);
  const f = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let v = 0;
    for (const [a, n, m, w] of oct) {
      const fx = x / W * n, fy = y / H * m, ix = fx | 0, iy = fy | 0, dx = fx - ix, dy = fy - iy, k = iy * (n + 1) + ix;
      const sx = dx * dx * (3 - 2 * dx), sy = dy * dy * (3 - 2 * dy);
      v += w * ((a[k] * (1 - sx) + a[k + 1] * sx) * (1 - sy) + (a[k + n + 1] * (1 - sx) + a[k + n + 2] * sx) * sy);
    }
    f[y * W + x] = v * .75 + (1 - y / H) * .25;
  }
  return fields[W + 'x' + H] = f;
}
export const warm = (W, H) => (window.requestIdleCallback || setTimeout)(() => field(W, H));

export function portrait(canvas, src) {
  const g = canvas.getContext('2d'), img = new Image();
  let base, out, noise, start = 0, running = false, good = true;
  const ready = new Promise(r => img.onload = r); img.src = src;
  ready.then(() => {
    const W = canvas.width, H = canvas.height, s = Math.min(W / img.width, H / img.height);
    g.drawImage(img, (W - img.width * s) / 2, H - img.height * s, img.width * s, img.height * s);
    base = g.getImageData(0, 0, W, H); out = g.createImageData(W, H);
  });
  function frame(now) {
    if (!running || !canvas.isConnected) { running = false; return; }
    noise ||= field(base.width, base.height);
    const p = RM ? 1 : Math.min(1, (now - start) / 1400), t = p * p * 1.18;  // ease in: slow catch, fast finish
    const b = base.data, o = out.data, edge = good ? [125, 243, 192] : [255, 90, 74];
    for (let i = 0, q = 0; i < noise.length; i++, q += 4) {
      const a = b[q + 3]; o[q + 3] = a; if (!a) continue;
      const n = noise[i];
      if (n < t - .05) { const v = Math.random() * 150 + 40; o[q] = v * .55; o[q + 1] = v * .7; o[q + 2] = v; }
      else if (n < t) { const k = (t - n) / .05; o[q] = edge[0]; o[q + 1] = edge[1] * (1 - k * .3); o[q + 2] = edge[2]; }
      else { o[q] = b[q]; o[q + 1] = b[q + 1]; o[q + 2] = b[q + 2]; }
    }
    g.putImageData(out, 0, 0);
    if (RM && p >= 1) { running = false; return; }
    requestAnimationFrame(frame);
  }
  return {
    ready,
    burn(ok = true) { good = ok; if (running) return; running = true; ready.then(() => { start = performance.now(); requestAnimationFrame(frame); }); },
    stop() { running = false; },
  };
}
