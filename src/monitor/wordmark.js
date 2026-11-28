// Original JIBRIL wordmark: engineered angular glyphs drawn on a 6-unit-high grid.
// Every outline here is our own geometry; no font files are used.
const GLYPHS = {
  J: { w: 4, outer: [[0, 0], [3.2, 0], [4, 0.8], [4, 6], [2.8, 6], [2.8, 1.2], [1.2, 1.2], [1.2, 2.2], [0, 2.2]], holes: [] },
  I: { w: 1.2, outer: [[0, 0], [1.2, 0], [1.2, 6], [0, 6]], holes: [] },
  B: { w: 4, outer: [[0, 0], [3.4, 0], [4, 0.6], [4, 2.6], [3.5, 3], [4, 3.4], [4, 5.4], [3.4, 6], [0, 6]], holes: [[1.2, 1.1, 2.8, 2.4], [1.2, 3.6, 2.8, 4.9]] },
  R: { w: 4.3, outer: [[0, 0], [1.2, 0], [1.2, 2.4], [2.2, 2.4], [3, 0], [4.3, 0], [3.4, 2.6], [4, 3.2], [4, 5.4], [3.4, 6], [0, 6]], holes: [[1.2, 3.5, 2.8, 4.9]] },
  L: { w: 4, outer: [[0, 0], [4, 0], [4, 1.2], [1.2, 1.2], [1.2, 6], [0, 6]], holes: [] },
};
const GAP = 0.9;

// Fills an <svg> element with the wordmark (y flipped for SVG, holes via evenodd).
export function renderWordmarkSvg(svg, text = 'JIBRIL') {
  let x = 0;
  const parts = [];
  for (const ch of text) {
    const g = GLYPHS[ch];
    if (!g) continue;
    const pt = ([px, py]) => `${(x + px).toFixed(2)} ${(6 - py).toFixed(2)}`;
    let d = 'M' + g.outer.map(pt).join('L') + 'Z';
    for (const [x0, y0, x1, y1] of g.holes) d += 'M' + [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(pt).join('L') + 'Z';
    parts.push(d);
    x += g.w + GAP;
  }
  const width = x - GAP;
  svg.setAttribute('viewBox', `0 0 ${width.toFixed(2)} 6`);
  svg.innerHTML = `<path fill-rule="evenodd" d="${parts.join('')}"/>`;
}
