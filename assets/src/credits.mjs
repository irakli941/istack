// Credits: the projects istack is built from, stacked, with istack standing on top of them.
import { brick, bubble, color, frame, heading, landing, terminal, timeline } from './lib.mjs';

// Bottom of the tower first. `took` is what istack owes each one, in a few words.
export const sources = [
  { name: 'pstack', took: 'plan, build, try, review', fill: color.rules },
  { name: 'mattpocock/skills', took: 'the grilling skills', fill: color.memory },
  { name: "karpathy's LLM wiki", took: 'docs/ as memory', fill: color.checks },
  { name: 'claude-obsidian', took: 'hot.md, the docs check', fill: color.app },
  { name: 'icm-architect', took: 'docs tested with no memory', fill: '#B9A2FF' },
  { name: 'claude-code-best-practice', took: 'blocked commands, formatter', fill: '#FF9BC0' },
];

// `compact` is the narrow version for phones: the tower without the list beside it.
export function credits({ compact = false } = {}) {
  const T = 16;
  const tl = timeline(T);
  const CX = compact ? 250 : 902;
  const GROUND = compact ? 478 : 388;
  const BH = 43;
  const first = 0.9;
  const every = 0.75;
  const landed = (i) => first + i * every;
  const last = landed(sources.length) + 0.5;
  const out = [[T - 0.7, { o: 1 }], [T - 0.3, { o: 0 }, 'hold']];
  const drop = (level, t, inner) => `<g transform="translate(0 ${-level * BH})"><g opacity="0" class="${tl.anim([...landing(t), ...out.map(([s, p, e]) => [s, { ...p, y: 0 }, e])])}">${inner}</g></g>`;

  const tower = sources.map((src, i) => drop(i, landed(i), brick(tl, { w: 400, h: BH, fill: src.fill, label: src.name, labelSize: 18, mouth: i % 2 ? 'smile' : 'flat', blinks: [last + 1 + i * 0.9, last + 5.3 + i * 0.4] }))).join('');
  const us = drop(sources.length, last, brick(tl, { w: 190, h: BH, fill: color.accent, label: 'istack', labelSize: 20, blinks: [last + 0.8, last + 3.2, last + 6.1] }));
  // Seven bricks high is a little wobbly.
  const sway = tl.anim([[last + 0.3, { r: 0 }, 'io'], [last + 1.1, { r: 1.1 }, 'io'], [last + 2.3, { r: -0.9 }, 'io'], [last + 3.5, { r: 0.6 }, 'io'], [last + 4.6, { r: -0.3 }, 'io'], [last + 5.6, { r: 0 }, 'hold']]);
  const thanks = `<g transform="translate(-104 ${-sources.length * BH - 30})"><g opacity="0" class="${tl.pop(last + 0.6, T - 0.8)}">${bubble('thanks!')}</g></g>`;

  const ledger = terminal(tl, {
    x: 56,
    y: 178,
    w: 500,
    h: 204,
    size: 14,
    title: 'what istack took',
    rows: { whoWidth: 27 },
    scenes: [{ from: 0, to: T - 0.3, lines: sources.map((src, i) => ({ who: src.name, tone: src.fill, text: src.took, at: landed(i) + 0.1, typed: false })) }],
  });

  const body = [
    compact
      ? heading({ eyebrow: 'CREDITS', title: 'Standing on shoulders.', size: 37, x: 36, y: 46 })
      : heading({ eyebrow: 'CREDITS', title: 'Standing on shoulders.', size: 50, y: 52, lines: [['Six projects did the thinking first.']] }),
    compact ? '' : ledger,
    `<path d="M${CX - 250} ${GROUND + 2} H${CX + 250}" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>`,
    `<g transform="translate(${CX} ${GROUND})"><g class="${sway}">${tower}${us}${thanks}</g></g>`,
  ].join('\n');
  return frame({
    ...(compact ? { w: 500, h: 510 } : {}),
    label: `Standing on shoulders: six bricks stack up, one for each project istack is built from, and a small istack brick lands on top and says thanks. ${sources.map((s) => `${s.name}: ${s.took}`).join('. ')}.`,
    css: tl.css(),
    body,
  });
}
