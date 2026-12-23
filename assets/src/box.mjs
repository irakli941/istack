// What's in the box: the three bricks say what each one is for.
import { brick, bubble, color, frame, heading, landing, timeline } from './lib.mjs';

const parts = [
  { label: 'CLAUDE.md', fill: color.rules, mouth: 'flat', name: 'RULES', says: 'read me first.', does: 'One short page, read every session.', glasses: true },
  { label: 'docs/', fill: color.memory, mouth: 'smile', name: 'MEMORY', says: 'I remember.', does: 'What was decided, and why.', cheeks: true },
  { label: 'harness/', fill: color.checks, mouth: 'flat', name: 'PROOF', says: 'prove it.', does: 'Lint, tests and docs, before every merge.' },
];
const glasses = '<g fill="none" stroke="var(--line)" stroke-width="3"><circle cx="-17" r="11.5"/><circle cx="17" r="11.5"/><path d="M-5.5 0 h11"/></g>';
const cheeks = '<ellipse cx="-30" cy="8" rx="6" ry="4" fill="#FF8552" opacity=".55"/><ellipse cx="30" cy="8" rx="6" ry="4" fill="#FF8552" opacity=".55"/>';

// `compact` is the narrow version for phones: the three bricks under each other.
export function box({ compact = false } = {}) {
  const T = 14;
  const tl = timeline(T);
  const BW = 290;
  const BH = 58;
  const TURN = 3.1;
  const hop = (t) => [[t, { y: 0 }, 'out'], [t + 0.15, { y: -13 }, 'in'], [t + 0.3, { y: 0 }, 'out'], [t + 0.4, { y: -5 }, 'in'], [t + 0.5, { y: 0 }, 'hold']];

  const column = (part, i) => {
    const [cx, base] = compact ? [210, 286 + i * 216] : [230 + i * 370, 304];
    const at = 2.0 + i * TURN;
    const fall = tl.anim([...landing(0.35 + i * 0.4), [T - 0.6, { y: 0, o: 1 }], [T - 0.2, { y: 0, o: 0 }, 'hold']]);
    const hops = tl.anim([...hop(at), ...hop(11.7 + i * 0.12)]);
    const face = brick(tl, { w: BW, h: BH, fill: part.fill, label: part.label, mouth: part.mouth, blinks: [at + 1.4, 12.9 - i * 0.3], extra: part.glasses ? glasses : part.cheeks ? cheeks : '' });
    return `<g transform="translate(${cx} ${base})">
<g class="${fall}"><g class="${hops}">${face}</g></g>
<g transform="translate(${BW / 2 - 6} ${-BH - 8})"><g opacity="0" class="${tl.pop(at + 0.1, at + TURN - 0.2)}">${bubble(part.says, { size: 22 })}</g></g>
<g opacity="0" class="${tl.show(at + 0.3, T - 0.4)}">
<text y="34" font-size="13" letter-spacing="3.2" text-anchor="middle" class="mb ac">${part.name}</text>
<text y="60" font-size="${compact ? 16.5 : 18}" text-anchor="middle" class="b t">${part.does}</text></g></g>`;
  };

  const ground = compact
    ? parts.map((_, i) => `<path d="M40 ${288 + i * 216} H380" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>`).join('')
    : '<path d="M56 306 H1144" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>';
  const title = compact
    ? `${heading({ eyebrow: "WHAT'S IN THE BOX", title: 'Three bricks', size: 44, x: 36, y: 46 })}<text x="33" y="132" font-size="44" letter-spacing="-0.88" class="h ac">under your app.</text>`
    : heading({ eyebrow: "WHAT'S IN THE BOX", title: 'Three bricks under your app.', size: 50, y: 52 });

  const body = [title, ground, ...parts.map(column)].join('\n');
  return frame({
    ...(compact ? { w: 420, h: 150 + 3 * 216 + 4 } : {}),
    label:
      'Three bricks under your app. CLAUDE.md is the rules: one short page, read every session. It says: read me first. docs/ is the memory: what was decided, and why. It says: I remember. harness/ is the proof: lint, tests and docs, before every merge. It says: prove it.',
    css: tl.css(),
    body,
  });
}
