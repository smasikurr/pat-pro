
{ PALETTE_PRESETS };

const PATTERN_CATEGORIES = ['All', 'Check', 'Lines', 'Geometric', 'Organic'];

const CHECK_PATTERNS = [
  { id: 'checkerboard', name: 'Checkerboard', category: 'Check' },
  { id: 'gingham', name: 'Gingham', category: 'Check' },
  { id: 'buffalo', name: 'Buffalo Check', category: 'Check' },
  { id: 'windowpane', name: 'Windowpane', category: 'Check' },
  { id: 'tattersall', name: 'Tattersall', category: 'Check' },
  { id: 'plaid', name: 'Tartan Plaid', category: 'Check' },
  { id: 'houndstooth', name: 'Houndstooth', category: 'Check' },
  { id: 'argyle', name: 'Argyle', category: 'Check' },
  { id: 'diagonal', name: 'Diagonal Check', category: 'Check' },
  { id: 'glen-plaid', name: 'Glen Plaid', category: 'Check' },
  { id: 'madras', name: 'Madras Check', category: 'Check' },
  { id: 'harlequin', name: 'Harlequin', category: 'Check' },
  { id: 'pinwheel-check', name: 'Pinwheel Check', category: 'Check' },
];

const LINE_PATTERNS = [
  { id: 'stripes', name: 'Classic Stripes', category: 'Lines' },
  { id: 'diagonal-stripes', name: 'Diagonal Stripes', category: 'Lines' },
  { id: 'waves', name: 'Sine Waves', category: 'Lines' },
  { id: 'chevron', name: 'Chevron', category: 'Lines' },
  { id: 'herringbone', name: 'Herringbone', category: 'Lines' },
  { id: 'basketweave', name: 'Basketweave', category: 'Lines' },
  { id: 'horizontal-stripes', name: 'Horizontal Stripes', category: 'Lines' },
  { id: 'pinstripes', name: 'Pinstripes', category: 'Lines' },
  { id: 'zigzag', name: 'Zigzag', category: 'Lines' },
  { id: 'crosshatch', name: 'Crosshatch', category: 'Lines' },
  { id: 'double-waves', name: 'Double Waves', category: 'Lines' },
  { id: 'zebra-stripes', name: 'Zebra Stripes', category: 'Lines' },
  { id: 'diagonal-grid', name: 'Diagonal Grid', category: 'Lines' },
  { id: 'railroad', name: 'Railroad Tracks', category: 'Lines' },
];

const GEOMETRIC_PATTERNS = [
  { id: 'polka-dots', name: 'Polka Dots', category: 'Geometric' },
  { id: 'halftone', name: 'Halftone Grid', category: 'Geometric' },
  { id: 'hexagon', name: 'Honeycomb Hex', category: 'Geometric' },
  { id: 'triangles', name: 'Geo Triangles', category: 'Geometric' },
  { id: 'scallop', name: 'Scallop Scales', category: 'Geometric' },
  { id: 'ogee', name: 'Moroccan Ogee', category: 'Geometric' },
  { id: 'octagons', name: 'Octagons', category: 'Geometric' },
  { id: 'overlapping-rings', name: 'Overlapping Rings', category: 'Geometric' },
  { id: 'plus-signs', name: 'Plus Signs', category: 'Geometric' },
  { id: 'trianglify-mesh', name: 'Trianglify Mesh', category: 'Geometric' },
  { id: 'quatrefoil', name: 'Moroccan Quatrefoil', category: 'Geometric' },
  { id: 'art-deco-fan', name: 'Art Deco Fan', category: 'Geometric' },
  { id: 'islamic-star', name: 'Islamic Star', category: 'Geometric' },
  { id: 'isometric-cubes', name: 'Isometric Cubes', category: 'Geometric' },
  { id: 'brick-subway', name: 'Brick / Subway', category: 'Geometric' },
  { id: 'fish-scales', name: 'Fish Scales', category: 'Geometric' },
  { id: 'concentric-circles', name: 'Concentric Circles', category: 'Geometric' },
  { id: 'sunburst', name: 'Sunburst', category: 'Geometric' },
  { id: 'diamonds', name: 'Diamonds', category: 'Geometric' },
  { id: 'polka-grid', name: 'Polka Grid', category: 'Geometric' },
  { id: 'greek-key', name: 'Greek Key', category: 'Geometric' },
  { id: 'starburst-grid', name: 'Starburst Grid', category: 'Geometric' },
  { id: 'voronoi-cells', name: 'Voronoi Cells', category: 'Geometric' },
  { id: 'truchet-loops', name: 'Truchet Loops', category: 'Geometric' },
  { id: 'girih-star', name: 'Girih Star', category: 'Geometric' },
  { id: 'radial-mandala', name: 'Radial Mandala', category: 'Geometric' },
  { id: 'fractal-spiral', name: 'Fractal Spiral', category: 'Geometric' },
];

const ORGANIC_PATTERNS = [
  { id: 'memphis', name: 'Memphis 80s', category: 'Organic' },
  { id: 'terrazzo', name: 'Terrazzo', category: 'Organic' },
  { id: 'confetti', name: 'Confetti', category: 'Organic' },
  { id: 'organic-blobs', name: 'Organic Blobs', category: 'Organic' },
  { id: 'guilloche-spiro', name: 'Guilloche Spiro', category: 'Organic' },
  { id: 'leopard-spots', name: 'Leopard Spots', category: 'Organic' },
  { id: 'dalmatian', name: 'Dalmatian Spots', category: 'Organic' },
  { id: 'pebbles', name: 'River Pebbles', category: 'Organic' },
  { id: 'leaves', name: 'Botanical Leaves', category: 'Organic' },
  { id: 'raindrops', name: 'Raindrops', category: 'Organic' },
  { id: 'woodgrain', name: 'Woodgrain', category: 'Organic' },
  { id: 'clouds', name: 'Minimal Clouds', category: 'Organic' },
  { id: 'bubbles', name: 'Soap Bubbles', category: 'Organic' },
  { id: 'penrose-quasi', name: 'Penrose Quasi', category: 'Organic' },
  { id: 'gradient-mesh', name: 'Gradient Mesh', category: 'Organic' },
  { id: 'l-system-flora', name: 'L-System Flora', category: 'Organic' },
];

const PATTERNS = [
  ...CHECK_PATTERNS,
  ...LINE_PATTERNS,
  ...GEOMETRIC_PATTERNS,
  ...ORGANIC_PATTERNS,
];

// Deterministic PRNG (Mulberry32)
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function f(n) {
  return Number(n.toFixed(2));
}

/**
 * Generates a wavy/hand-drawn SVG path string between (x1, y1) and (x2, y2).
 * Endpoints stay fixed so tile boundaries remain 100% seamless.
 */
function wavySegmentD(x1, y1, x2, y2, amp, rand, segments = 4, move = true) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 0.01 || amp <= 0.01) {
    return `${move ? `M${f(x1)},${f(y1)} ` : ''}L${f(x2)},${f(y2)}`;
  }
  const nx = -dy / len;
  const ny = dx / len;
  let d = move ? `M${f(x1)},${f(y1)}` : '';
  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    const tm = (t0 + t1) / 2;
    const offset = (rand() - 0.5) * 2 * amp;
    const cx = x1 + dx * tm + nx * offset;
    const cy = y1 + dy * tm + ny * offset;
    const endOffset = i === segments - 1 ? 0 : (rand() - 0.5) * amp * 0.7;
    const ex = x1 + dx * t1 + nx * endOffset;
    const ey = y1 + dy * t1 + ny * endOffset;
    d += ` Q${f(cx)},${f(cy)} ${f(ex)},${f(ey)}`;
  }
  return d;
}

function makeShapeHelpers(waviness = 0, seed = 1, tileSize = 80) {
  const amp = (waviness / 100) * Math.max(2, tileSize * 0.06);
  const rand = mulberry32(seed);
  const isWavy = waviness > 0;

  return {
    isWavy,
    amp,
    rand,
    line(x1, y1, x2, y2, attrs = '') {
      if (!isWavy) {
        return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" ${attrs} />`;
      }
      const d = wavySegmentD(x1, y1, x2, y2, amp, rand, 4, true);
      return `<path d="${d}" ${attrs} />`;
    },
    rect(x, y, w, h, attrs = '') {
      if (!isWavy) {
        return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" ${attrs} />`;
      }
      const d = [
        wavySegmentD(x, y, x + w, y, amp, rand, 3, true),
        wavySegmentD(x + w, y, x + w, y + h, amp, rand, 3, false),
        wavySegmentD(x + w, y + h, x, y + h, amp, rand, 3, false),
        wavySegmentD(x, y + h, x, y, amp, rand, 3, false),
        'Z',
      ].join(' ');
      return `<path d="${d}" ${attrs} />`;
    },
    polygon(pts, attrs = '') {
      if (!isWavy) {
        const ptStr = pts.map(([px, py]) => `${f(px)},${f(py)}`).join(' ');
        return `<polygon points="${ptStr}" ${attrs} />`;
      }
      const parts = [];
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % pts.length];
        parts.push(wavySegmentD(x1, y1, x2, y2, amp, rand, 3, i === 0));
      }
      parts.push('Z');
      return `<path d="${parts.join(' ')}" ${attrs} />`;
    },
    circle(cx, cy, r, attrs = '') {
      if (!isWavy) {
        return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" ${attrs} />`;
      }
      const steps = 10;
      const pts = [];
      for (let i = 0; i < steps; i++) {
        const angle = (i / steps) * Math.PI * 2;
        const rr = r + (rand() - 0.5) * amp * 1.1;
        pts.push([cx + Math.cos(angle) * rr, cy + Math.sin(angle) * rr]);
      }
      let d = '';
      for (let i = 0; i < steps; i++) {
        const p0 = pts[i];
        const p1 = pts[(i + 1) % steps];
        const mx = (p0[0] + p1[0]) / 2;
        const my = (p0[1] + p1[1]) / 2;
        if (i === 0) {
          const prev = pts[steps - 1];
          d += `M${f((prev[0] + p0[0]) / 2)},${f((prev[1] + p0[1]) / 2)}`;
        }
        d += ` Q${f(p0[0])},${f(p0[1])} ${f(mx)},${f(my)}`;
      }
      d += ' Z';
      return `<path d="${d}" ${attrs} />`;
    },
  };
}

/**
 * Returns the inner SVG elements for a single seamless tile of size `s x s`.
 */
function buildTileElements(
  type,
  { size, stroke, base, primary, accent, highlight, opacity = 100, waviness = 0, wavySeed = 1, jitter = 0, spacing = 0 }
) {
  const s = size;
  const half = s / 2;
  const q = s / 4;
  const op = (opacity / 100).toFixed(2);
  const w = Math.min(stroke, s * 0.45);
  const hl = highlight || accent;
  const effectiveWave = Math.min(100, waviness + jitter * 0.65);
  const sh = makeShapeHelpers(effectiveWave, wavySeed, s);

  switch (type) {
    // ================= CHECK PATTERNS =================
    case 'checkerboard':
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="checks" fill="${primary}" fill-opacity="${op}">
          ${sh.rect(0, 0, half, half)}
          ${sh.rect(half, half, half, half)}
        </g>
      `;

    case 'gingham':
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="horizontal-bands" fill="${primary}" fill-opacity="${((opacity * 0.45) / 100).toFixed(2)}">
          ${sh.rect(0, 0, s, half)}
        </g>
        <g id="vertical-bands" fill="${primary}" fill-opacity="${((opacity * 0.45) / 100).toFixed(2)}">
          ${sh.rect(0, 0, half, s)}
        </g>
      `;

    case 'buffalo':
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="buffalo-base" fill="${primary}" fill-opacity="${((opacity * 0.5) / 100).toFixed(2)}">
          ${sh.rect(0, 0, s, half)}
          ${sh.rect(0, 0, half, s)}
        </g>
        <g id="buffalo-accent" fill="${accent}" fill-opacity="${((opacity * 0.35) / 100).toFixed(2)}">
          ${sh.rect(half, half, half, half)}
        </g>
      `;

    case 'windowpane': {
      const sw = Math.max(1, w * 0.4);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="windowpane-lines" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(half, 0, half, s)}
          ${sh.line(0, half, s, half)}
        </g>
      `;
    }

    case 'tattersall': {
      const sw = Math.max(1, w * 0.35);
      const p1 = s * 0.25;
      const p2 = s * 0.75;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="tattersall-primary" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(p1, 0, p1, s)}
          ${sh.line(0, p1, s, p1)}
        </g>
        <g id="tattersall-accent" stroke="${accent}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(p2, 0, p2, s)}
          ${sh.line(0, p2, s, p2)}
        </g>
      `;
    }

    case 'plaid': {
      const band = s * 0.28;
      const thin = Math.max(1, w * 0.25);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="plaid-primary" fill="${primary}" fill-opacity="${((opacity * 0.4) / 100).toFixed(2)}">
          ${sh.rect(0, s * 0.15, s, band)}
          ${sh.rect(s * 0.15, 0, band, s)}
        </g>
        <g id="plaid-accent" stroke="${accent}" stroke-width="${f(thin)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, s * 0.72, s, s * 0.72)}
          ${sh.line(s * 0.72, 0, s * 0.72, s)}
        </g>
      `;
    }

    case 'houndstooth': {
      const pts = [
        [0, 0], [q, 0], [half, q], [half, 0], [s - q, 0], [s, q],
        [s, half], [s - q, half], [half, q], [half, s - q], [q, s],
        [0, s], [0, s - q], [q, half], [0, half],
      ];
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="houndstooth-shape" fill="${primary}" fill-opacity="${op}">
          ${sh.polygon(pts)}
        </g>
      `;
    }

    case 'argyle': {
      const sw = Math.max(1, w * 0.25);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="argyle-diamonds" fill="${primary}" fill-opacity="${((opacity * 0.65) / 100).toFixed(2)}">
          ${sh.polygon([[half, 0], [s, half], [half, s], [0, half]])}
        </g>
        <g id="argyle-overcheck" stroke="${accent}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, 0, s, s)}
          ${sh.line(s, 0, 0, s)}
        </g>
      `;
    }

    case 'diagonal':
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="diagonal-checks" fill="${primary}" fill-opacity="${((opacity * 0.5) / 100).toFixed(2)}">
          ${sh.polygon([[0, 0], [half, 0], [0, half]])}
          ${sh.polygon([[s, half], [s, s], [half, s]])}
          ${sh.polygon([[half, 0], [s, half], [half, s], [0, half]], `fill="${accent}" fill-opacity="${((opacity * 0.35) / 100).toFixed(2)}"`)}
        </g>
      `;

    // ================= LINE / WAVE / CHEVRON / HERRINGBONE =================
    case 'stripes': {
      const sw = Math.max(2, w * 0.8);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="stripes-primary" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(q, 0, q, s)}
        </g>
        <g id="stripes-accent" stroke="${accent}" stroke-width="${f(sw * 0.5)}" stroke-opacity="${op}" fill="none">
          ${sh.line(s * 0.75, 0, s * 0.75, s)}
        </g>
      `;
    }

    case 'diagonal-stripes': {
      const sw = Math.max(2, w * 0.65);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="diag-stripes-primary" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(-half, half, half, -half)}
          ${sh.line(0, s, s, 0)}
          ${sh.line(half, s + half, s + half, half)}
        </g>
        <g id="diag-stripes-accent" stroke="${accent}" stroke-width="${f(sw * 0.4)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, half, half, 0)}
          ${sh.line(half, s, s, half)}
        </g>
      `;
    }

    case 'waves': {
      const sw = Math.max(1.5, w * 0.45);
      const amp = s * 0.14 + (waviness / 100) * (s * 0.08);
      const y1 = s * 0.25;
      const y2 = s * 0.75;
      const wavePath = (y) =>
        `M0,${f(y)} C${f(q)},${f(y - amp)} ${f(q)},${f(y + amp)} ${f(half)},${f(y)} C${f(s * 0.75)},${f(y - amp)} ${f(s * 0.75)},${f(y + amp)} ${f(s)},${f(y)}`;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="waves-primary" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linecap="round">
          <path d="${wavePath(y1)}" />
        </g>
        <g id="waves-accent" stroke="${accent}" stroke-width="${f(sw * 0.8)}" stroke-opacity="${op}" fill="none" stroke-linecap="round">
          <path d="${wavePath(y2)}" />
        </g>
      `;
    }

    case 'chevron': {
      const sw = Math.max(1.5, w * 0.5);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="chevron-primary" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linejoin="round">
          ${sh.line(0, q, half, 0)}
          ${sh.line(half, 0, s, q)}
          ${sh.line(0, s * 0.75, half, half)}
          ${sh.line(half, half, s, s * 0.75)}
        </g>
        <g id="chevron-accent" stroke="${accent}" stroke-width="${f(sw * 0.6)}" stroke-opacity="${op}" fill="none" stroke-linejoin="round">
          ${sh.line(0, s, half, s * 0.75)}
          ${sh.line(half, s * 0.75, s, s)}
        </g>
      `;
    }

    case 'herringbone': {
      const sw = Math.max(1.5, w * 0.4);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="herringbone-primary" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linecap="square">
          ${sh.line(0, 0, half, half)}
          ${sh.line(half, half, s, 0)}
          ${sh.line(0, half, half, s)}
          ${sh.line(half, s, s, half)}
        </g>
        <g id="herringbone-accent" stroke="${accent}" stroke-width="${f(sw * 0.55)}" stroke-opacity="${op}" fill="none">
          ${sh.line(half, 0, half, s)}
        </g>
      `;
    }

    case 'basketweave': {
      const pad = s * 0.08;
      const bw = half - pad * 1.5;
      const bh = (half - pad * 2) / 2;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="basketweave-primary" fill="${primary}" fill-opacity="${op}">
          ${sh.rect(pad, pad, bw, bh)}
          ${sh.rect(pad, pad + bh + pad * 0.5, bw, bh)}
          ${sh.rect(half + pad * 0.5, half + pad, bw, bh)}
          ${sh.rect(half + pad * 0.5, half + pad + bh + pad * 0.5, bw, bh)}
        </g>
        <g id="basketweave-accent" fill="${accent}" fill-opacity="${op}">
          ${sh.rect(half + pad, pad, bh, bw)}
          ${sh.rect(half + pad + bh + pad * 0.5, pad, bh, bw)}
          ${sh.rect(pad, half + pad * 0.5, bh, bw)}
          ${sh.rect(pad + bh + pad * 0.5, half + pad * 0.5, bh, bw)}
        </g>
      `;
    }

    // ================= GEOMETRIC PATTERNS =================
    case 'polka-dots': {
      const r1 = Math.max(3, s * 0.14);
      const r2 = Math.max(2, s * 0.1);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="dots-primary" fill="${primary}" fill-opacity="${op}">
          ${sh.circle(q, q, r1)}
          ${sh.circle(s * 0.75, s * 0.75, r1)}
        </g>
        <g id="dots-accent" fill="${accent}" fill-opacity="${op}">
          ${sh.circle(s * 0.75, q, r2)}
          ${sh.circle(q, s * 0.75, r2)}
        </g>
      `;
    }

    case 'halftone': {
      const r1 = Math.max(2, s * 0.16);
      const r2 = Math.max(1.5, s * 0.1);
      const r3 = Math.max(1, s * 0.06);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="halftone-dots" fill="${primary}" fill-opacity="${op}">
          ${sh.circle(q, q, r1)}
          ${sh.circle(s * 0.75, q, r2)}
          ${sh.circle(q, s * 0.75, r2)}
          ${sh.circle(s * 0.75, s * 0.75, r3)}
        </g>
      `;
    }

    case 'hexagon': {
      const sw = Math.max(1.5, w * 0.35);
      const pts = [
        [half, 0],
        [s, q],
        [s, s * 0.75],
        [half, s],
        [0, s * 0.75],
        [0, q],
      ];
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="hex-grid" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.15) / 100).toFixed(2)}">
          ${sh.polygon(pts)}
        </g>
      `;
    }

    case 'triangles': {
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="tri-primary" fill="${primary}" fill-opacity="${op}">
          ${sh.polygon([[0, 0], [half, 0], [q, half]])}
          ${sh.polygon([[half, half], [s, half], [s * 0.75, s]])}
        </g>
        <g id="tri-accent" fill="${accent}" fill-opacity="${((opacity * 0.75) / 100).toFixed(2)}">
          ${sh.polygon([[half, 0], [s, 0], [s * 0.75, half]])}
          ${sh.polygon([[0, half], [half, half], [q, s]])}
        </g>
      `;
    }

    case 'scallop': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="scallop-arcs" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.18) / 100).toFixed(2)}">
          <path d="M0,${f(half)} A${f(half)},${f(half)} 0 0,1 ${f(s)},${f(half)} Z" />
          <path d="M${f(-half)},${f(s)} A${f(half)},${f(half)} 0 0,1 ${f(half)},${f(s)} Z" />
          <path d="M${f(half)},${f(s)} A${f(half)},${f(half)} 0 0,1 ${f(s + half)},${f(s)} Z" />
        </g>
      `;
    }

    case 'ogee': {
      const sw = Math.max(1.5, w * 0.35);
      const d1 = `M${f(half)},0 C${f(s * 0.8)},${f(q)} ${f(s)},${f(q)} ${f(s)},${f(half)} C${f(s)},${f(s * 0.75)} ${f(s * 0.8)},${f(s * 0.75)} ${f(half)},${f(s)} C${f(s * 0.2)},${f(s * 0.75)} 0,${f(s * 0.75)} 0,${f(half)} C0,${f(q)} ${f(s * 0.2)},${f(q)} ${f(half)},0 Z`;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="ogee-shape" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.18) / 100).toFixed(2)}">
          <path d="${d1}" />
        </g>
      `;
    }

    // ================= ORGANIC / MEMPHIS / TERRAZZO =================
    case 'memphis': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="memphis-shapes" fill-opacity="${op}" stroke-opacity="${op}">
          ${sh.circle(s * 0.22, s * 0.22, Math.max(2.5, s * 0.08), `fill="${accent}"`)}
          ${sh.polygon([[s * 0.68, s * 0.15], [s * 0.88, s * 0.32], [s * 0.64, s * 0.36]], `fill="${primary}"`)}
          ${sh.rect(s * 0.16, s * 0.66, s * 0.18, s * 0.08, `fill="${hl}"`)}
          ${sh.line(s * 0.55, s * 0.65, s * 0.72, s * 0.82, `stroke="${primary}" stroke-width="${f(sw)}" stroke-linecap="round"`)}
          ${sh.line(s * 0.72, s * 0.82, s * 0.88, s * 0.68, `stroke="${primary}" stroke-width="${f(sw)}" stroke-linecap="round"`)}
        </g>
      `;
    }

    case 'terrazzo': {
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="terrazzo-chips" fill-opacity="${op}">
          ${sh.polygon([[s * 0.1, s * 0.15], [s * 0.32, s * 0.1], [s * 0.26, s * 0.32], [s * 0.12, s * 0.28]], `fill="${primary}"`)}
          ${sh.polygon([[s * 0.58, s * 0.12], [s * 0.82, s * 0.18], [s * 0.74, s * 0.36]], `fill="${accent}"`)}
          ${sh.polygon([[s * 0.38, s * 0.44], [s * 0.56, s * 0.48], [s * 0.48, s * 0.64], [s * 0.34, s * 0.56]], `fill="${hl}"`)}
          ${sh.polygon([[s * 0.12, s * 0.68], [s * 0.28, s * 0.74], [s * 0.18, s * 0.9]], `fill="${accent}"`)}
          ${sh.polygon([[s * 0.66, s * 0.66], [s * 0.88, s * 0.72], [s * 0.84, s * 0.9], [s * 0.64, s * 0.84]], `fill="${primary}"`)}
        </g>
      `;
    }

    case 'confetti': {
      const sw = Math.max(2, w * 0.45);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="confetti-bits" stroke-width="${f(sw)}" stroke-linecap="round" stroke-opacity="${op}" fill-opacity="${op}">
          ${sh.line(s * 0.15, s * 0.18, s * 0.28, s * 0.26, `stroke="${primary}"`)}
          ${sh.line(s * 0.72, s * 0.14, s * 0.82, s * 0.28, `stroke="${accent}"`)}
          ${sh.line(s * 0.45, s * 0.42, s * 0.58, s * 0.38, `stroke="${hl}"`)}
          ${sh.line(s * 0.2, s * 0.74, s * 0.32, s * 0.64, `stroke="${accent}"`)}
          ${sh.line(s * 0.68, s * 0.72, s * 0.84, s * 0.82, `stroke="${primary}"`)}
          ${sh.circle(s * 0.5, s * 0.15, Math.max(1.5, s * 0.04), `fill="${hl}"`)}
          ${sh.circle(s * 0.15, s * 0.48, Math.max(1.5, s * 0.04), `fill="${primary}"`)}
          ${sh.circle(s * 0.84, s * 0.5, Math.max(1.5, s * 0.04), `fill="${accent}"`)}
        </g>
      `;
    }

    case 'organic-blobs': {
      const blobSh = makeShapeHelpers(Math.max(45, waviness), wavySeed + 7, s);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="organic-blobs" fill-opacity="${((opacity * 0.8) / 100).toFixed(2)}">
          ${blobSh.circle(s * 0.28, s * 0.28, s * 0.16, `fill="${primary}"`)}
          ${blobSh.circle(s * 0.74, s * 0.7, s * 0.18, `fill="${accent}"`)}
          ${blobSh.circle(s * 0.75, s * 0.24, s * 0.1, `fill="${hl}"`)}
        </g>
      `;
    }

    case 'octagons': {
      const sw = Math.max(1.5, w * 0.35);
      const c = s * 0.29;
      const oct = [
        [c, 0], [s - c, 0], [s, c], [s, s - c],
        [s - c, s], [c, s], [0, s - c], [0, c],
      ];
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="octagons-grid" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.18) / 100).toFixed(2)}">
          ${sh.polygon(oct)}
        </g>
      `;
    }

    case 'overlapping-rings': {
      const sw = Math.max(1.5, w * 0.35);
      const r = s * 0.34;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="overlapping-rings" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.circle(half, half, r)}
          ${sh.circle(0, 0, r)}
          ${sh.circle(s, 0, r)}
          ${sh.circle(0, s, r)}
          ${sh.circle(s, s, r)}
        </g>
        <g id="overlapping-rings-accent" stroke="${accent}" stroke-width="${f(sw * 0.65)}" stroke-opacity="${op}" fill="none">
          ${sh.circle(half, 0, r * 0.55)}
          ${sh.circle(half, s, r * 0.55)}
          ${sh.circle(0, half, r * 0.55)}
          ${sh.circle(s, half, r * 0.55)}
        </g>
      `;
    }

    case 'plus-signs': {
      const sw = Math.max(2, w * 0.5);
      const arm = s * 0.14;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="plus-primary" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" stroke-linecap="round">
          ${sh.line(q - arm, q, q + arm, q)}
          ${sh.line(q, q - arm, q, q + arm)}
          ${sh.line(s * 0.75 - arm, s * 0.75, s * 0.75 + arm, s * 0.75)}
          ${sh.line(s * 0.75, s * 0.75 - arm, s * 0.75, s * 0.75 + arm)}
        </g>
        <g id="plus-accent" stroke="${accent}" stroke-width="${f(sw * 0.8)}" stroke-opacity="${op}" stroke-linecap="round">
          ${sh.line(s * 0.75 - arm, q, s * 0.75 + arm, q)}
          ${sh.line(s * 0.75, q - arm, s * 0.75, q + arm)}
          ${sh.line(q - arm, s * 0.75, q + arm, s * 0.75)}
          ${sh.line(q, s * 0.75 - arm, q, s * 0.75 + arm)}
        </g>
      `;
    }

    case 'trianglify-mesh': {
      const jRand = mulberry32(wavySeed + 31);
      const jx = (jRand() - 0.5) * s * 0.22;
      const jy = (jRand() - 0.5) * s * 0.22;
      const cx = half + jx;
      const cy = half + jy;
      const tris = [
        { pts: [[0, 0], [half, 0], [cx, cy]], fill: primary, op: 0.75 },
        { pts: [[half, 0], [s, 0], [cx, cy]], fill: accent, op: 0.65 },
        { pts: [[s, 0], [s, half], [cx, cy]], fill: hl, op: 0.55 },
        { pts: [[s, half], [s, s], [cx, cy]], fill: primary, op: 0.5 },
        { pts: [[s, s], [half, s], [cx, cy]], fill: accent, op: 0.8 },
        { pts: [[half, s], [0, s], [cx, cy]], fill: hl, op: 0.7 },
        { pts: [[0, s], [0, half], [cx, cy]], fill: primary, op: 0.6 },
        { pts: [[0, half], [0, 0], [cx, cy]], fill: accent, op: 0.5 },
      ];
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="trianglify-mesh" stroke="${base}" stroke-width="0.75" stroke-opacity="${op}">
          ${tris.map((t) => sh.polygon(t.pts, `fill="${t.fill}" fill-opacity="${((opacity * t.op) / 100).toFixed(2)}"`)).join('\n          ')}
        </g>
      `;
    }

    case 'guilloche-spiro': {
      const sw = Math.max(1, w * 0.3);
      const R = s * 0.36;
      const r = s * 0.12;
      const d = s * 0.22;
      const steps = 72;
      const pts = [];
      const gRand = mulberry32(wavySeed + 53);
      const wAmp = (waviness / 100) * (s * 0.04);
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 6;
        const wob = waviness > 0 ? (gRand() - 0.5) * wAmp : 0;
        const x = half + (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t) + wob;
        const y = half + (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t) + wob;
        pts.push(`${i === 0 ? 'M' : 'L'}${f(x)},${f(y)}`);
      }
      const pathD = pts.join(' ') + ' Z';
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="guilloche-spiro" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          <path d="${pathD}" />
        </g>
        <g id="guilloche-center" stroke="${accent}" stroke-width="${f(sw * 0.7)}" stroke-opacity="${op}" fill="none">
          ${sh.circle(half, half, s * 0.14)}
        </g>
      `;
    }

    // ================= NEW CHECK PATTERNS (+4) =================
    case 'glen-plaid': {
      const sw = Math.max(1, w * 0.25);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="glen-fine" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${((opacity * 0.5) / 100).toFixed(2)}" fill="none">
          ${sh.line(s * 0.12, 0, s * 0.12, s)}
          ${sh.line(s * 0.24, 0, s * 0.24, s)}
          ${sh.line(0, s * 0.12, s, s * 0.12)}
          ${sh.line(0, s * 0.24, s, s * 0.24)}
        </g>
        <g id="glen-band" fill="${accent}" fill-opacity="${((opacity * 0.25) / 100).toFixed(2)}">
          ${sh.rect(half, 0, q, s)}
          ${sh.rect(0, half, s, q)}
        </g>
      `;
    }

    case 'madras': {
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="madras-p" fill="${primary}" fill-opacity="${((opacity * 0.35) / 100).toFixed(2)}">
          ${sh.rect(0, s * 0.1, s, s * 0.22)}
          ${sh.rect(s * 0.2, 0, s * 0.18, s)}
        </g>
        <g id="madras-a" fill="${accent}" fill-opacity="${((opacity * 0.35) / 100).toFixed(2)}">
          ${sh.rect(0, s * 0.55, s, s * 0.14)}
          ${sh.rect(s * 0.6, 0, s * 0.24, s)}
        </g>
        <g id="madras-h" fill="${hl}" fill-opacity="${((opacity * 0.4) / 100).toFixed(2)}">
          ${sh.rect(0, s * 0.82, s, s * 0.08)}
        </g>
      `;
    }

    case 'harlequin':
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="harlequin-p" fill="${primary}" fill-opacity="${op}">
          ${sh.polygon([[half, 0], [s, half], [half, s], [0, half]])}
        </g>
        <g id="harlequin-a" fill="${accent}" fill-opacity="${((opacity * 0.5) / 100).toFixed(2)}">
          ${sh.polygon([[0, 0], [half, 0], [0, half]])}
          ${sh.polygon([[s, 0], [s, half], [half, 0]])}
          ${sh.polygon([[0, half], [0, s], [half, s]])}
          ${sh.polygon([[s, half], [s, s], [half, s]])}
        </g>
      `;

    case 'pinwheel-check':
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="pinwheel-p" fill="${primary}" fill-opacity="${op}">
          ${sh.polygon([[0, 0], [half, 0], [half, half]])}
          ${sh.polygon([[s, s], [half, s], [half, half]])}
        </g>
        <g id="pinwheel-a" fill="${accent}" fill-opacity="${((opacity * 0.75) / 100).toFixed(2)}">
          ${sh.polygon([[s, 0], [s, half], [half, half]])}
          ${sh.polygon([[0, s], [0, half], [half, half]])}
        </g>
      `;

    // ================= NEW LINE PATTERNS (+8) =================
    case 'horizontal-stripes': {
      const sw = Math.max(2, w * 0.8);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="h-stripes-p" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, q, s, q)}
        </g>
        <g id="h-stripes-a" stroke="${accent}" stroke-width="${f(sw * 0.5)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, s * 0.75, s, s * 0.75)}
        </g>
      `;
    }

    case 'pinstripes': {
      const sw = Math.max(1, w * 0.25);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="pinstripes" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(s * 0.2, 0, s * 0.2, s)}
          ${sh.line(s * 0.4, 0, s * 0.4, s)}
          ${sh.line(s * 0.6, 0, s * 0.6, s)}
          ${sh.line(s * 0.8, 0, s * 0.8, s)}
        </g>
      `;
    }

    case 'zigzag': {
      const sw = Math.max(1.5, w * 0.45);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="zigzag-p" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linejoin="miter">
          ${sh.line(0, q, q, 0)}
          ${sh.line(q, 0, half, q)}
          ${sh.line(half, q, s * 0.75, 0)}
          ${sh.line(s * 0.75, 0, s, q)}
        </g>
        <g id="zigzag-a" stroke="${accent}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linejoin="miter">
          ${sh.line(0, s * 0.75, q, half)}
          ${sh.line(q, half, half, s * 0.75)}
          ${sh.line(half, s * 0.75, s * 0.75, half)}
          ${sh.line(s * 0.75, half, s, s * 0.75)}
        </g>
      `;
    }

    case 'crosshatch': {
      const sw = Math.max(1, w * 0.3);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="crosshatch-p" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, 0, s, s)}
          ${sh.line(s, 0, 0, s)}
        </g>
        <g id="crosshatch-a" stroke="${accent}" stroke-width="${f(sw * 0.8)}" stroke-opacity="${((opacity * 0.6) / 100).toFixed(2)}" fill="none">
          ${sh.line(half, 0, s, half)}
          ${sh.line(0, half, half, s)}
          ${sh.line(half, 0, 0, half)}
          ${sh.line(s, half, half, s)}
        </g>
      `;
    }

    case 'double-waves': {
      const sw = Math.max(1.5, w * 0.4);
      const amp = s * 0.12 + (waviness / 100) * (s * 0.06);
      const wp = (y) =>
        `M0,${f(y)} C${f(q)},${f(y - amp)} ${f(q)},${f(y + amp)} ${f(half)},${f(y)} C${f(s * 0.75)},${f(y - amp)} ${f(s * 0.75)},${f(y + amp)} ${f(s)},${f(y)}`;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="dwaves-p" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          <path d="${wp(s * 0.2)}" />
          <path d="${wp(s * 0.32)}" />
        </g>
        <g id="dwaves-a" stroke="${accent}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          <path d="${wp(s * 0.7)}" />
          <path d="${wp(s * 0.82)}" />
        </g>
      `;
    }

    case 'zebra-stripes': {
      const sw = Math.max(2, w * 0.9);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="zebra" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linecap="round">
          <path d="M0,${f(s * 0.15)} Q${f(q)},${f(s * 0.05)} ${f(half)},${f(s * 0.2)} T${f(s)},${f(s * 0.15)}" />
          <path d="M0,${f(s * 0.5)} Q${f(q)},${f(s * 0.62)} ${f(half)},${f(s * 0.45)} T${f(s)},${f(s * 0.5)}" />
          <path d="M0,${f(s * 0.85)} Q${f(q)},${f(s * 0.75)} ${f(half)},${f(s * 0.9)} T${f(s)},${f(s * 0.85)}" />
        </g>
      `;
    }

    case 'diagonal-grid': {
      const sw = Math.max(1.5, w * 0.4);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="diag-grid" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, 0, s, s)}
          ${sh.line(s, 0, 0, s)}
        </g>
      `;
    }

    case 'railroad': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="railroad-tracks" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(s * 0.3, 0, s * 0.3, s)}
          ${sh.line(s * 0.7, 0, s * 0.7, s)}
        </g>
        <g id="railroad-ties" stroke="${accent}" stroke-width="${f(sw * 1.2)}" stroke-opacity="${op}" fill="none">
          ${sh.line(s * 0.2, q, s * 0.8, q)}
          ${sh.line(s * 0.2, s * 0.75, s * 0.8, s * 0.75)}
        </g>
      `;
    }

    // ================= NEW GEOMETRIC PATTERNS (+12) =================
    case 'quatrefoil': {
      const sw = Math.max(1.5, w * 0.35);
      const r = s * 0.24;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="quatrefoil" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.16) / 100).toFixed(2)}">
          ${sh.circle(half, q, r)}
          ${sh.circle(half, s * 0.75, r)}
          ${sh.circle(q, half, r)}
          ${sh.circle(s * 0.75, half, r)}
        </g>
      `;
    }

    case 'art-deco-fan': {
      const sw = Math.max(1.2, w * 0.3);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="art-deco-fan" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.15) / 100).toFixed(2)}">
          <path d="M0,${f(s)} A${f(half)},${f(half)} 0 0,1 ${f(s)},${f(s)} Z" />
          <path d="M${f(q * 0.6)},${f(s)} A${f(s * 0.35)},${f(s * 0.35)} 0 0,1 ${f(s - q * 0.6)},${f(s)} Z" fill="none" />
          ${sh.line(half, s, half, half)}
          ${sh.line(half, s, q, s * 0.62)}
          ${sh.line(half, s, s * 0.75, s * 0.62)}
        </g>
      `;
    }

    case 'islamic-star': {
      const sw = Math.max(1.5, w * 0.35);
      const p1 = [[half, s * 0.08], [s * 0.86, s * 0.72], [s * 0.14, s * 0.72]];
      const p2 = [[half, s * 0.92], [s * 0.14, s * 0.28], [s * 0.86, s * 0.28]];
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="islamic-star" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.2) / 100).toFixed(2)}">
          ${sh.polygon(p1)}
          ${sh.polygon(p2)}
        </g>
      `;
    }

    case 'isometric-cubes': {
      const sw = Math.max(1, w * 0.3);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="iso-cubes" stroke="${base}" stroke-width="${f(sw)}" stroke-opacity="${op}">
          ${sh.polygon([[half, 0], [s, q], [half, half], [0, q]], `fill="${primary}" fill-opacity="${op}"`)}
          ${sh.polygon([[0, q], [half, half], [half, s], [0, s * 0.75]], `fill="${accent}" fill-opacity="${op}"`)}
          ${sh.polygon([[half, half], [s, q], [s, s * 0.75], [half, s]], `fill="${hl}" fill-opacity="${((opacity * 0.65) / 100).toFixed(2)}"`)}
        </g>
      `;
    }

    case 'brick-subway': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="brick-mortar" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(0, half, s, half)}
          ${sh.line(0, s, s, s)}
          ${sh.line(half, 0, half, half)}
          ${sh.line(0, half, 0, s)}
        </g>
      `;
    }

    case 'fish-scales': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="fish-scales" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.18) / 100).toFixed(2)}">
          <path d="M0,0 A${f(half)},${f(half)} 0 0,0 ${f(s)},0" />
          <path d="M${f(-half)},${f(half)} A${f(half)},${f(half)} 0 0,0 ${f(half)},${f(half)}" />
          <path d="M${f(half)},${f(half)} A${f(half)},${f(half)} 0 0,0 ${f(s + half)},${f(half)}" />
        </g>
      `;
    }

    case 'concentric-circles': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="concentric" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.circle(half, half, s * 0.44)}
          ${sh.circle(half, half, s * 0.28)}
        </g>
        <g id="concentric-core" fill="${accent}" fill-opacity="${op}">
          ${sh.circle(half, half, s * 0.12)}
        </g>
      `;
    }

    case 'sunburst': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="sunburst-rays" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(half, 0, half, s)}
          ${sh.line(0, half, s, half)}
          ${sh.line(0, 0, s, s)}
          ${sh.line(s, 0, 0, s)}
        </g>
        <g id="sunburst-core" fill="${accent}" fill-opacity="${op}">
          ${sh.circle(half, half, s * 0.16)}
        </g>
      `;
    }

    case 'diamonds': {
      const sw = Math.max(1.5, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="diamonds-outline" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.2) / 100).toFixed(2)}">
          ${sh.polygon([[half, s * 0.08], [s * 0.92, half], [half, s * 0.92], [s * 0.08, half]])}
        </g>
      `;
    }

    case 'polka-grid': {
      const r = Math.max(2, s * 0.1);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="polka-grid" fill="${primary}" fill-opacity="${op}">
          ${sh.circle(q, q, r)}
          ${sh.circle(s * 0.75, q, r)}
          ${sh.circle(q, s * 0.75, r)}
          ${sh.circle(s * 0.75, s * 0.75, r)}
        </g>
      `;
    }

    case 'greek-key': {
      const sw = Math.max(1.5, w * 0.4);
      const d = `M0,${f(s * 0.8)} L${f(s * 0.8)},${f(s * 0.8)} L${f(s * 0.8)},${f(s * 0.2)} L${f(s * 0.2)},${f(s * 0.2)} L${f(s * 0.2)},${f(s * 0.6)} L${f(s * 0.6)},${f(s * 0.6)} L${f(s * 0.6)},${f(s * 0.4)} L${f(s * 0.4)},${f(s * 0.4)}`;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="greek-key" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linecap="square">
          <path d="${d}" />
        </g>
      `;
    }

    case 'starburst-grid': {
      const sw = Math.max(1.2, w * 0.3);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="starburst-grid" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(q, q * 0.4, q, q * 1.6)}
          ${sh.line(q * 0.4, q, q * 1.6, q)}
          ${sh.line(s * 0.75, s * 0.6, s * 0.75, s * 0.9)}
          ${sh.line(s * 0.6, s * 0.75, s * 0.9, s * 0.75)}
        </g>
        <g id="starburst-accent" stroke="${accent}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          ${sh.line(s * 0.65, s * 0.15, s * 0.85, s * 0.35)}
          ${sh.line(s * 0.85, s * 0.15, s * 0.65, s * 0.35)}
        </g>
      `;
    }

    // ================= NEW ORGANIC PATTERNS (+8) =================
    case 'leopard-spots': {
      const lSh = makeShapeHelpers(Math.max(40, waviness), wavySeed + 19, s);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="leopard-outer" fill="${primary}" fill-opacity="${op}">
          ${lSh.circle(s * 0.26, s * 0.28, s * 0.12)}
          ${lSh.circle(s * 0.74, s * 0.72, s * 0.13)}
          ${lSh.circle(s * 0.76, s * 0.24, s * 0.09)}
        </g>
        <g id="leopard-inner" fill="${accent}" fill-opacity="${op}">
          ${lSh.circle(s * 0.26, s * 0.28, s * 0.06)}
          ${lSh.circle(s * 0.74, s * 0.72, s * 0.065)}
          ${lSh.circle(s * 0.76, s * 0.24, s * 0.045)}
        </g>
      `;
    }

    case 'dalmatian': {
      const dSh = makeShapeHelpers(Math.max(50, waviness), wavySeed + 23, s);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="dalmatian-spots" fill="${primary}" fill-opacity="${op}">
          ${dSh.circle(s * 0.2, s * 0.22, s * 0.08)}
          ${dSh.circle(s * 0.68, s * 0.18, s * 0.11)}
          ${dSh.circle(s * 0.45, s * 0.52, s * 0.09)}
          ${dSh.circle(s * 0.18, s * 0.78, s * 0.1)}
          ${dSh.circle(s * 0.8, s * 0.76, s * 0.07)}
        </g>
      `;
    }

    case 'pebbles': {
      const pSh = makeShapeHelpers(Math.max(35, waviness), wavySeed + 29, s);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="pebbles" fill-opacity="${((opacity * 0.8) / 100).toFixed(2)}">
          ${pSh.circle(s * 0.28, s * 0.28, s * 0.16, `fill="${primary}"`)}
          ${pSh.circle(s * 0.74, s * 0.3, s * 0.13, `fill="${accent}"`)}
          ${pSh.circle(s * 0.32, s * 0.74, s * 0.14, `fill="${hl}"`)}
          ${pSh.circle(s * 0.75, s * 0.75, s * 0.15, `fill="${primary}"`)}
        </g>
      `;
    }

    case 'leaves': {
      const sw = Math.max(1.2, w * 0.3);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="leaves" fill="${primary}" fill-opacity="${((opacity * 0.75) / 100).toFixed(2)}" stroke="${accent}" stroke-width="${f(sw)}" stroke-opacity="${op}">
          <path d="M${f(q)},${f(s * 0.12)} Q${f(s * 0.45)},${f(s * 0.25)} ${f(q)},${f(s * 0.45)} Q${f(s * 0.05)},${f(s * 0.25)} ${f(q)},${f(s * 0.12)} Z" />
          <path d="M${f(s * 0.75)},${f(s * 0.52)} Q${f(s * 0.95)},${f(s * 0.65)} ${f(s * 0.75)},${f(s * 0.88)} Q${f(s * 0.55)},${f(s * 0.65)} ${f(s * 0.75)},${f(s * 0.52)} Z" fill="${accent}" />
        </g>
      `;
    }

    case 'raindrops': {
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="raindrops" fill="${primary}" fill-opacity="${op}">
          <path d="M${f(q)},${f(s * 0.12)} Q${f(q + s * 0.1)},${f(s * 0.3)} ${f(q)},${f(s * 0.36)} A${f(s * 0.08)},${f(s * 0.08)} 0 1,1 ${f(q - 0.01)},${f(s * 0.36)} Z" />
          <path d="M${f(s * 0.75)},${f(s * 0.52)} Q${f(s * 0.85)},${f(s * 0.7)} ${f(s * 0.75)},${f(s * 0.76)} A${f(s * 0.08)},${f(s * 0.08)} 0 1,1 ${f(s * 0.749)},${f(s * 0.76)} Z" fill="${accent}" />
        </g>
      `;
    }

    case 'woodgrain': {
      const sw = Math.max(1.2, w * 0.35);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="woodgrain" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none">
          <path d="M0,${f(s * 0.2)} Q${f(half)},${f(s * 0.12)} ${f(s)},${f(s * 0.2)}" />
          <path d="M0,${f(s * 0.5)} Q${f(half)},${f(s * 0.38)} ${f(s)},${f(s * 0.5)}" />
          <path d="M0,${f(s * 0.8)} Q${f(half)},${f(s * 0.72)} ${f(s)},${f(s * 0.8)}" />
        </g>
      `;
    }

    case 'clouds': {
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="clouds" fill="${primary}" fill-opacity="${((opacity * 0.75) / 100).toFixed(2)}">
          ${sh.circle(s * 0.35, s * 0.45, s * 0.14)}
          ${sh.circle(s * 0.5, s * 0.38, s * 0.17)}
          ${sh.circle(s * 0.65, s * 0.45, s * 0.13)}
          ${sh.rect(s * 0.32, s * 0.45, s * 0.36, s * 0.14)}
        </g>
      `;
    }

    case 'bubbles': {
      const sw = Math.max(1.2, w * 0.3);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="bubbles" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.15) / 100).toFixed(2)}">
          ${sh.circle(s * 0.28, s * 0.3, s * 0.15)}
          ${sh.circle(s * 0.72, s * 0.68, s * 0.18)}
          ${sh.circle(s * 0.74, s * 0.24, s * 0.08)}
          ${sh.circle(s * 0.24, s * 0.76, s * 0.09)}
        </g>
      `;
    }

    // ================= MATHEMATICAL / GENERATIVE (+4) =================
    case 'voronoi-cells': {
      const sw = Math.max(1.2, w * 0.35);
      const cells = [
        { pts: [[0, 0], [s * 0.42, 0], [s * 0.34, s * 0.38], [0, s * 0.45]], fill: primary, op: 0.22 },
        { pts: [[s * 0.42, 0], [s, 0], [s, s * 0.36], [s * 0.64, s * 0.42], [s * 0.34, s * 0.38]], fill: accent, op: 0.25 },
        { pts: [[0, s * 0.45], [s * 0.34, s * 0.38], [s * 0.56, s * 0.68], [s * 0.3, s], [0, s]], fill: hl, op: 0.2 },
        { pts: [[s * 0.34, s * 0.38], [s * 0.64, s * 0.42], [s, s * 0.36], [s, s], [s * 0.3, s], [s * 0.56, s * 0.68]], fill: primary, op: 0.12 },
      ];
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="voronoi-cells" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" stroke-linejoin="round">
          ${cells.map((c) => sh.polygon(c.pts, `fill="${c.fill}" fill-opacity="${((opacity * c.op) / 100).toFixed(2)}"`)).join('\n          ')}
        </g>
      `;
    }

    case 'truchet-loops': {
      const sw = Math.max(2, w * 0.5);
      const tRand = mulberry32(wavySeed + 41);
      const flip = tRand() > 0.5;
      const arcs = flip
        ? `
          <path d="M0,${f(half)} A${f(half)},${f(half)} 0 0,1 ${f(half)},0" />
          <path d="M${f(half)},${f(s)} A${f(half)},${f(half)} 0 0,1 ${f(s)},${f(half)}" />
        `
        : `
          <path d="M${f(half)},0 A${f(half)},${f(half)} 0 0,0 ${f(s)},${f(half)}" />
          <path d="M0,${f(half)} A${f(half)},${f(half)} 0 0,0 ${f(half)},${f(s)}" />
        `;
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="truchet-loops" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linecap="round">
          ${arcs}
        </g>
        <g id="truchet-dots" fill="${accent}" fill-opacity="${op}">
          ${sh.circle(half, half, Math.max(2, sw * 0.55))}
        </g>
      `;
    }

    case 'girih-star': {
      const sw = Math.max(1.2, w * 0.3);
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? s * 0.42 : s * 0.2;
        pts.push([half + Math.cos(a) * r, half + Math.sin(a) * r]);
      }
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="girih-star" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.22) / 100).toFixed(2)}" stroke-linejoin="round">
          ${sh.polygon(pts)}
        </g>
        <g id="girih-core" stroke="${primary}" stroke-width="${f(sw * 0.7)}" stroke-opacity="${op}" fill="none">
          ${sh.circle(half, half, s * 0.12)}
        </g>
      `;
    }

    case 'penrose-quasi': {
      const sw = Math.max(1, w * 0.28);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="penrose-kites" stroke="${base}" stroke-width="${f(sw)}" stroke-opacity="${op}">
          ${sh.polygon([[half, 0], [s * 0.85, s * 0.35], [half, half], [s * 0.15, s * 0.35]], `fill="${primary}" fill-opacity="${((opacity * 0.8) / 100).toFixed(2)}"`)}
          ${sh.polygon([[half, half], [s * 0.85, s * 0.65], [half, s], [s * 0.15, s * 0.65]], `fill="${accent}" fill-opacity="${((opacity * 0.75) / 100).toFixed(2)}"`)}
          ${sh.polygon([[0, half], [s * 0.15, s * 0.35], [half, half], [s * 0.15, s * 0.65]], `fill="${hl}" fill-opacity="${((opacity * 0.6) / 100).toFixed(2)}"`)}
          ${sh.polygon([[s, half], [s * 0.85, s * 0.35], [half, half], [s * 0.85, s * 0.65]], `fill="${hl}" fill-opacity="${((opacity * 0.6) / 100).toFixed(2)}"`)}
        </g>
      `;
    }

    case 'radial-mandala': {
      const sw = Math.max(1.2, w * 0.3);
      const spokes = 8;
      const lines = [];
      const petals = [];
      for (let i = 0; i < spokes; i++) {
        const a = (i / spokes) * Math.PI * 2;
        const x2 = half + Math.cos(a) * (s * 0.42);
        const y2 = half + Math.sin(a) * (s * 0.42);
        lines.push(sh.line(half, half, x2, y2));
        const px = half + Math.cos(a) * (s * 0.28);
        const py = half + Math.sin(a) * (s * 0.28);
        petals.push(sh.circle(px, py, s * 0.09));
      }
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="mandala-petals" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="${accent}" fill-opacity="${((opacity * 0.2) / 100).toFixed(2)}">
          ${petals.join('\n          ')}
        </g>
        <g id="mandala-spokes" stroke="${primary}" stroke-width="${f(sw * 0.8)}" stroke-opacity="${op}" fill="none">
          ${lines.join('\n          ')}
          ${sh.circle(half, half, s * 0.42)}
          ${sh.circle(half, half, s * 0.16)}
        </g>
      `;
    }

    case 'gradient-mesh': {
      const mSh = makeShapeHelpers(Math.max(40, waviness), wavySeed + 67, s);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="gradient-mesh-nodes">
          ${mSh.circle(s * 0.25, s * 0.28, s * 0.32, `fill="${primary}" fill-opacity="${((opacity * 0.38) / 100).toFixed(2)}"`)}
          ${mSh.circle(s * 0.76, s * 0.32, s * 0.3, `fill="${accent}" fill-opacity="${((opacity * 0.38) / 100).toFixed(2)}"`)}
          ${mSh.circle(s * 0.52, s * 0.74, s * 0.34, `fill="${hl}" fill-opacity="${((opacity * 0.36) / 100).toFixed(2)}"`)}
        </g>
      `;
    }

    case 'fractal-spiral': {
      const sw = Math.max(1.2, w * 0.3);
      const pts = [];
      const steps = 42;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 4.5;
        const r = (i / steps) * (s * 0.44);
        const x = half + Math.cos(t) * r;
        const y = half + Math.sin(t) * r;
        pts.push(`${i === 0 ? 'M' : 'L'}${f(x)},${f(y)}`);
      }
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="fractal-spiral" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" fill="none" stroke-linecap="round">
          <path d="${pts.join(' ')}" />
        </g>
        <g id="spiral-nodes" fill="${accent}" fill-opacity="${op}">
          ${sh.circle(half, half, Math.max(2, sw * 0.9))}
          ${sh.circle(half + s * 0.32, half, Math.max(1.5, sw * 0.65))}
        </g>
      `;
    }

    case 'l-system-flora': {
      const sw = Math.max(1.2, w * 0.3);
      const branches = [];
      const leaves = [];
      function branch(x, y, len, angle, depth) {
        if (depth <= 0) {
          leaves.push(sh.circle(x, y, Math.max(1.8, s * 0.045)));
          return;
        }
        const x2 = x + Math.cos(angle) * len;
        const y2 = y + Math.sin(angle) * len;
        branches.push(sh.line(x, y, x2, y2));
        branch(x2, y2, len * 0.68, angle - 0.52, depth - 1);
        branch(x2, y2, len * 0.68, angle + 0.52, depth - 1);
      }
      branch(half, s * 0.9, s * 0.28, -Math.PI / 2, 3);
      return `
        <rect width="${s}" height="${s}" fill="${base}" />
        <g id="l-system-branches" stroke="${primary}" stroke-width="${f(sw)}" stroke-opacity="${op}" stroke-linecap="round">
          ${branches.join('\n          ')}
        </g>
        <g id="l-system-leaves" fill="${accent}" fill-opacity="${op}">
          ${leaves.join('\n          ')}
        </g>
      `;
    }

    default:
      return `<rect width="${s}" height="${s}" fill="${base}" />`;
  }
}

/**
 * Builds a complete SVG string either as a single seamless tile or a full tiled artboard.
 */
function buildSVG(state, { forExport = false } = {}) {
  const patId = forExport ? "pat-pro-tile" : "pat-" + Math.random().toString(36).slice(2, 9);
  const {
    type,
    size,
    aspectRatio = 1,
    stroke,
    rotation = 0,
    opacity = 100,
    waviness = 0,
    wavySeed = 1,
    jitter = 0,
    spacing = 0,
    mergeType = '',
    mergeOpacity = 50,
    mergeScale = 1,
    mergeOffsetX = 0,
    mergeOffsetY = 0,
    mergeRotation = 0,
    mergeBlend = 'normal',
    base,
    primary,
    accent,
    highlight,
    tileOnly = false,
    artboardSize = 1200,
    artboardWidth,
    artboardHeight,
  } = state;

  const tileWidth = Math.max(10, Math.round(size * aspectRatio));
  const tileHeight = size;
  const scaleX = tileWidth / size;
  const tileContent = buildTileElements(type, {
    size,
    stroke,
    base,
    primary,
    accent,
    highlight,
    opacity,
    waviness,
    wavySeed,
    jitter,
    spacing,
  });

  const spacingScale = spacing > 0 ? Math.max(0.55, 1 - (spacing / 100) * 0.35) : 1;
  const sRand = mulberry32(wavySeed + 101);
  const jitterShiftX = jitter > 0 ? (sRand() - 0.5) * (jitter / 100) * (size * 0.08) : 0;
  const jitterShiftY = jitter > 0 ? (sRand() - 0.5) * (jitter / 100) * (size * 0.08) : 0;
  const halfS = size / 2;
  const motifTransform =
    Math.abs(spacingScale - 1) > 0.001 || Math.abs(jitterShiftX) > 0.01 || Math.abs(jitterShiftY) > 0.01
      ? `translate(${f(halfS + jitterShiftX)}, ${f(halfS + jitterShiftY)}) scale(${f(spacingScale)}) translate(${f(-halfS)}, ${f(-halfS)})`
      : '';

  let innerTile = tileContent.trim();
  if (mergeType && mergeType !== 'none') {
    const mergeContent = buildTileElements(mergeType, {
      size,
      stroke,
      base: 'none',
      primary: accent,
      accent: primary,
      highlight,
      opacity: mergeOpacity,
      waviness,
      wavySeed: wavySeed + 777,
      jitter,
      spacing,
    }).trim();
    const ox = (mergeOffsetX / 100) * size;
    const oy = (mergeOffsetY / 100) * size;
    const mHalf = size / 2;
    const hasMergeTx =
      Math.abs(mergeScale - 1) > 0.001 ||
      Math.abs(ox) > 0.01 ||
      Math.abs(oy) > 0.01 ||
      Math.abs(mergeRotation) > 0.01;
    const mergeTxAttr = hasMergeTx
      ? ` transform="translate(${f(ox)}, ${f(oy)}) translate(${f(mHalf)}, ${f(mHalf)}) rotate(${f(mergeRotation)}) scale(${f(mergeScale)}) translate(${f(-mHalf)}, ${f(-mHalf)})"`
      : '';
    const blendAttr = mergeBlend && mergeBlend !== 'normal' ? ` style="mix-blend-mode:${mergeBlend};"` : '';
    innerTile = `${innerTile}\n      <g id="merged-layer" opacity="${(mergeOpacity / 100).toFixed(2)}"${mergeTxAttr}${blendAttr}>\n        ${mergeContent}\n      </g>`;
  }
  if (motifTransform) {
    innerTile = `<rect width="${size}" height="${size}" fill="${base}" />\n      <g transform="${motifTransform}">\n        ${innerTile}\n      </g>`;
  }

  const wrappedTile =
    Math.abs(scaleX - 1) > 0.001
      ? `<g transform="scale(${f(scaleX)}, 1)">\n      ${innerTile}\n    </g>`
      : innerTile;

  const useGlobalFilter = !forExport && waviness > 0;
  const wavyFilterDef = useGlobalFilter
    ? `\n    <filter id="wavy-global" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="turbulence" baseFrequency="${(0.015 + (waviness / 100) * 0.035).toFixed(4)}" numOctaves="2" seed="${wavySeed}" result="turb" />
      <feDisplacementMap in="SourceGraphic" in2="turb" scale="${((waviness / 100) * 14).toFixed(2)}" xChannelSelector="R" yChannelSelector="G" />
    </filter>`
    : '';
  const wavyFilterAttr = useGlobalFilter ? ' filter="url(#wavy-global)"' : '';

  if (forExport && tileOnly) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${tileWidth}" height="${tileHeight}" viewBox="0 0 ${tileWidth} ${tileHeight}">${
      wavyFilterDef ? `\n  <defs>${wavyFilterDef}\n  </defs>` : ''
    }
  <g id="pattern-tile"${wavyFilterAttr}>
    ${wrappedTile}
  </g>
</svg>`;
  }

  const w = Math.min(10000, Math.max(100, artboardWidth || artboardSize));
  const h = Math.min(10000, Math.max(100, artboardHeight || artboardSize));
  const resScale = w / 1200;
  const scaledTileW = Math.round(tileWidth * resScale);
  const scaledTileH = Math.round(tileHeight * resScale);
  const transformAttr = rotation ? ` patternTransform="rotate(${rotation}) scale(${resScale})"` : ` patternTransform="scale(${resScale})"`;
  const preserveAttr = !forExport ? ' preserveAspectRatio="xMidYMid meet"' : '';

  return `${forExport ? '<?xml version="1.0" encoding="UTF-8"?>\n' : ''}<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="geometricPrecision"${preserveAttr}>
  <defs>${wavyFilterDef}
    <pattern id="${patId}" width="${tileWidth}" height="${tileHeight}" patternUnits="userSpaceOnUse"${transformAttr}>
      ${wrappedTile}
    </pattern>
  </defs>
  <rect id="pattern-fill" width="100%" height="100%" fill="url(#${patId})"${wavyFilterAttr} />
</svg>`;
}

if (typeof window !== 'undefined') {
  window.PATTERNS = PATTERNS;
}

window.PATTERN_CATEGORIES = PATTERN_CATEGORIES;
window.PATTERNS = PATTERNS;
window.CHECK_PATTERNS = CHECK_PATTERNS;
window.buildTileElements = buildTileElements;
window.buildSVG = buildSVG;
