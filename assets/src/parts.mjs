// Is it really used? Five parts stand in a tower and each use is counted. One of them sleeps
// through all of it, `istack parts` shows its row, and it wakes up.
import { brick, bubble, color, frame, heading, landing, terminal, timeline } from './lib.mjs';

// Top of the tower first, in the order `istack parts` prints them. `uses` are the seconds at
// which the part is used; `had` is its count before the picture starts.
const parts = [
  { name: 'grilling', fill: color.memory, had: 4, uses: [3.9], last: '8 Jan 2027' },
  { name: 'docs-checkup', fill: '#B9A2FF', had: 0, uses: [12.4], last: 'never', sleeps: true },
  { name: 'verify', fill: color.app, had: 7, uses: [2.0, 4.5], last: '9 Jan 2027' },
  { name: '/code-review', fill: color.rules, had: 10, uses: [2.7, 5.0], last: '9 Jan 2027' },
  { name: 'istack merge', fill: color.checks, had: 10, uses: [3.3, 5.5], last: '9 Jan 2027' },
];
const PRINTED = 6.2; // `istack parts` is typed
const WAKE = 10.2;

// One row of the table, with the columns as wide as the program makes them for these five parts.
const row = (p, times) => `${p.name.padEnd(14)}on     ${p.last.padEnd(12)}${times}`;

// `compact` is the narrow version for phones: the tower on top, the table under it.
export function used({ compact = false } = {}) {
  const T = 17;
  const tl = timeline(T);
  const RESET = T - 0.6;
  const until = RESET + 0.3;
  const BW = compact ? 250 : 340;
  const BH = 44;
  const CX = compact ? 170 : 850;
  const GROUND = compact ? 392 : 384;
  const hop = (t) => [[t, { y: 0 }, 'out'], [t + 0.13, { y: -9 }, 'in'], [t + 0.26, { y: 0 }, 'out'], [t + 0.35, { y: -3 }, 'in'], [t + 0.44, { y: 0 }, 'hold']];

  const tower = parts
    .map((p, i) => {
      const level = parts.length - 1 - i;
      const lands = 0.4 + level * 0.3;
      const fall = tl.anim([...landing(lands), [RESET, { y: 0, o: 1 }], [until, { y: 0, o: 0 }, 'hold']]);
      const jumps = [...(p.sleeps ? [WAKE + 0.1] : []), ...p.uses];
      const face = brick(tl, { w: BW, h: BH, fill: p.fill, label: p.name, labelSize: compact ? 16 : 19, mouth: p.sleeps ? 'flat' : 'smile', blinks: p.sleeps ? [13.6, 15.2] : [lands + 1.1 + i * 0.7, 9.1 + i * 0.8, 14.4 - i * 0.5], asleep: p.sleeps ? WAKE : undefined });
      // The count beside the brick: each number shows from one use to the next.
      const counts = [[lands + 0.3, p.had], ...p.uses.map((t, n) => [t + 0.1, p.had + n + 1])];
      const numbers = counts
        .map(([from, n], k) => {
          const to = counts[k + 1]?.[0] ?? until;
          return `<text y="6" font-size="16" text-anchor="middle" opacity="0" class="mb t ${tl.anim([[0, { o: 0 }, 'hold'], [from, { o: 1 }, 'hold'], [to, { o: 0 }, 'hold']])}">${n}</text>`;
        })
        .join('');
      const bump = tl.anim([[0, { s: 0, o: 0 }, 'hold'], [lands + 0.3, { s: 0, o: 1 }, 'back'], [lands + 0.6, { s: 1, o: 1 }, 'hold'], ...p.uses.flatMap((t) => [[t + 0.1, { s: 1.3, o: 1 }, 'out'], [t + 0.4, { s: 1, o: 1 }, 'hold']]), [RESET, { s: 1, o: 1 }], [until, { s: 1, o: 0 }, 'hold']]);
      const badge = `<g transform="translate(${BW / 2 + 40} ${-BH / 2})"><g opacity="0" class="${bump}"><rect x="-22" y="-11" width="52" height="30" rx="9" class="ln"/><rect x="-26" y="-15" width="52" height="30" rx="9" fill="var(--chip)" class="o" stroke-width="3.5"/>${numbers}</g></g>`;
      const plus = p.uses.map((t) => `<g transform="translate(${BW / 2 + 74} ${-BH / 2 + 4})"><text font-size="17" opacity="0" class="mb ac ${tl.anim([[0, { y: 0, o: 0 }, 'hold'], [t, { y: 0, o: 1 }, 'out'], [t + 0.8, { y: -14, o: 0 }, 'hold']])}">+1</text></g>`).join('');
      // The sleeper: letters drift up from it until it wakes, and a dashed ring finds it.
      const zs = p.sleeps
        ? `<g transform="translate(${BW / 2 + 78} ${-BH / 2 + 2})"><g opacity="0" class="${tl.show(1.9, WAKE, 0.2)}">${[0, 1, 2].map((k) => `<text font-size="${18 + k * 4}" class="h t ${tl.anim([[0, { o: 0 }, 'hold'], [k * 0.9, { x: 0, y: 0, o: 0 }], [k * 0.9 + 0.3, { x: 3, y: -5, o: 1 }], [k * 0.9 + 1.5, { x: 16, y: -30, o: 0 }, 'hold']], { T: 3.3 })}">z</text>`).join('')}</g></g>`
        : '';
      const ring = p.sleeps ? `<rect x="${-BW / 2 - 6}" y="${-BH - 6}" width="${BW + 12}" height="${BH + 12}" rx="19" fill="none" stroke="${color.accent}" stroke-width="5" stroke-dasharray="3 13" stroke-linecap="round" opacity="0" class="${tl.show(8.7, WAKE + 1.6, 0.2)}"/>` : '';
      return `<g transform="translate(${CX} ${GROUND - level * BH})"><g opacity="0" class="${fall}"><g class="${tl.anim(jumps.flatMap(hop))}">${face}</g></g>${badge}${plus}${zs}${ring}</g>`;
    })
    .join('\n');

  // The table as the program prints it. The count of a part is what it was when the table printed.
  const shown = (p) => p.had + p.uses.filter((t) => t < PRINTED).length;
  const table = terminal(tl, {
    ...(compact ? { x: 36, y: 424, w: 348, h: 196, size: 13 } : { x: 56, y: 134, w: 452, h: 244, size: 17 }),
    rows: { whoWidth: 2 },
    scenes: [
      {
        lines: [
          { who: '$', tone: 'you', text: 'istack parts', at: PRINTED, takes: 0.5 },
          { text: `${'PART'.padEnd(14)}STATE  ${'LAST USED'.padEnd(12)}TIMES`, color: 'dim', at: PRINTED + 0.8, typed: false },
          ...parts.map((p, i) => ({ text: row(p, shown(p)), color: p.sleeps ? 'you' : undefined, at: PRINTED + 1.05 + i * 0.25, typed: false })),
        ],
      },
    ],
  });
  const oops = compact ? '' : `<g transform="translate(${CX - BW / 2 - 14} ${GROUND - 3 * BH - 14})"><g opacity="0" class="${tl.pop(WAKE + 0.2, WAKE + 2.4)}">${bubble('oops.', { size: 22 })}</g></g>`;

  const title = compact
    ? `${heading({ eyebrow: 'IS IT REALLY USED?', title: 'Every use', size: 44, x: 36, y: 46 })}<text x="33" y="132" font-size="44" letter-spacing="-0.88" class="h ac">is counted.</text>`
    : heading({ eyebrow: 'IS IT REALLY USED?', title: 'Every use is counted.', size: 50, y: 52 });
  const ground = `<path d="M${CX - BW / 2 - (compact ? 14 : 60)} ${GROUND + 2} H${CX + BW / 2 + (compact ? 100 : 124)}" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>`;
  const body = [title, table, ground, tower, oops].join('\n');
  return frame({
    ...(compact ? { w: 420, h: 650 } : {}),
    label:
      'Is it really used? Five parts stand in a tower: grilling, docs-checkup, verify, /code-review and istack merge. Each time one is used, the number beside it goes up. docs-checkup sleeps through all of it and stays at 0. The command istack parts prints the table, and its row says: never, 0. Then docs-checkup wakes up, says oops, and is used for the first time.',
    css: tl.css(),
    body,
  });
}
