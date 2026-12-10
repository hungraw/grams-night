// Draws a cut-out on a canvas; burn() eats it away along fbm noise, leaving a silhouette of static
export function portrait(canvas, src) {
  const g = canvas.getContext('2d'), img = new Image();
  let base, noise, t = 0, running = false, good = true;
  const ready = new Promise(r => img.onload = r); img.src = src;
  ready.then(() => {
    const W = canvas.width, H = canvas.height, s = Math.min(W / img.width, H / img.height);
    g.drawImage(img, (W - img.width * s) / 2, H - img.height * s, img.width * s, img.height * s);
    base = g.getImageData(0, 0, W, H);
    const grid = (n, m) => Float32Array.from({ length: n * m }, Math.random);
    const oct = [[6, 8, .6], [14, 18, .3], [30, 40, .1]].map(([n, m, w]) => [grid(n + 1, m + 1), n, m, w]);
    noise = new Float32Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let v = 0;
      for (const [a, n, m, w] of oct) {
        const fx = x / W * n, fy = y / H * m, ix = fx | 0, iy = fy | 0, dx = fx - ix, dy = fy - iy, k = iy * (n + 1) + ix;
        v += w * ((a[k] * (1 - dx) + a[k + 1] * dx) * (1 - dy) + (a[k + n + 1] * (1 - dx) + a[k + n + 2] * dx) * dy);
      }
      noise[y * W + x] = v * .8 + (1 - y / H) * .2;  // burns from the feet up
    }
  });
  function frame() {
    if (!running) return;
    t = Math.min(1.15, t + .012);
    const out = g.createImageData(base.width, base.height), b = base.data, o = out.data;
    const edge = good ? [125, 243, 192] : [255, 90, 74];
    for (let i = 0, p = 0; i < noise.length; i++, p += 4) {
      const a = b[p + 3]; if (!a) continue;
      const n = noise[i];
      if (n < t - .06) { const v = Math.random() * 150 + 40; o[p] = v * .55; o[p + 1] = v * .7; o[p + 2] = v; o[p + 3] = a; }
      else if (n < t) { o[p] = edge[0]; o[p + 1] = edge[1]; o[p + 2] = edge[2]; o[p + 3] = a; }
      else { o[p] = b[p]; o[p + 1] = b[p + 1]; o[p + 2] = b[p + 2]; o[p + 3] = a; }
    }
    g.putImageData(out, 0, 0);
    requestAnimationFrame(frame);
  }
  return {
    ready,
    burn(ok = true) { good = ok; t = 0; if (!running) { running = true; ready.then(frame); } },
    stop() { running = false; },
  };
}
