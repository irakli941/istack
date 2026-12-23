// How a change reaches main: one change goes through every gate of `istack merge` and lands on
// main, then one with a bug in it is stopped at the checks.
import { brick, bubble, bug, burst, color, frame, heading, terminal, timeline } from './lib.mjs';

const gates = [
  { name: 'newest main', does: 'brought in first' },
  { name: 'pull request', does: 'tried, reviewed, proven' },
  { name: 'checks', does: 'lint, tests, docs' },
  { name: 'CI', does: 'if you have it' },
];

// `compact` is the narrow version for phones: the road runs down instead of across.
export function merge({ compact = false } = {}) {
  const T = 18;
  const tl = timeline(T);
  const BW = compact ? 116 : 136;
  const BH = 50;
  const ROAD = compact ? 104 : 304; // the line everything moves along
  const START = compact ? 200 : 120;
  const END = compact ? 640 : 1058;
  const spot = (i) => (compact ? 262 + i * 88 : 300 + i * 188);
  const place = (along) => (compact ? { x: ROAD, y: along } : { x: along, y: ROAD });
  const RESET = T - 0.5;

  // The first change stops for a moment in each gate. The second gets as far as the checks.
  const first = gates.map((_, i) => 1.4 + i * 1.35);
  const landed = 7.2;
  const second = [10.2, 11.4, 12.6];
  const drive = (stops, begin, tail) =>
    tl.anim([
      [0, { ...place(START), s: 0, o: 0 }, 'hold'],
      [begin, { ...place(START), s: 0, o: 1 }, 'back'],
      [begin + 0.35, { ...place(START), s: 1, o: 1 }, 'hold'],
      ...stops.flatMap((t, i) => [
        [t - 0.45, { ...place(i ? spot(i - 1) : START), s: 1, o: 1 }, 'io'],
        [t, { ...place(spot(i)), s: 1, o: 1 }, 'hold'],
      ]),
      ...tail,
    ]);
  const good = drive(first, 0.3, [
    [landed - 0.5, { ...place(spot(3)), s: 1, o: 1 }, 'io'],
    [landed, { ...place(END), s: 1, o: 1 }, 'hold'],
    [RESET, { ...place(END), s: 1, o: 1 }],
    [RESET + 0.3, { ...place(END), s: 1, o: 0 }, 'hold'],
  ]);
  const back = spot(1) + (spot(2) - spot(1)) * 0.42;
  const bad = drive(second, 9.0, [
    [second[2] + 0.5, { ...place(spot(2)), s: 1, o: 1 }, 'out'],
    [second[2] + 0.95, { ...place(back), s: 1, r: compact ? 0 : -5, o: 1 }, 'io'],
    [second[2] + 1.3, { ...place(back), s: 1, r: 0, o: 1 }, 'hold'],
    [RESET, { ...place(back), s: 1, o: 1 }],
    [RESET + 0.3, { ...place(back), s: 1, o: 0 }, 'hold'],
  ]);

  const lamp = (x, y, i) => {
    const on = (from, to) => tl.anim([[0, { o: 0 }, 'hold'], [from, { o: 1 }, 'hold'], [to, { o: 0 }, 'hold']]);
    const light = (fill, from, to) => `<circle r="13" fill="${fill}" class="o ${on(from, to)}" stroke-width="4" opacity="0"/>`;
    const pass = '<path d="M-6 0 l4 5 l8 -9" class="s"/>';
    const fail = '<path d="M-5 -5 l10 10 M5 -5 l-10 10" class="s"/>';
    const sign = (mark, from, to) => `<g opacity="0" class="${on(from, to)}">${mark}</g>`;
    const out = [`<circle r="13" fill="var(--chip)" class="o" stroke-width="4"/>`, light(color.checks, first[i] + 0.35, 8.8), sign(pass, first[i] + 0.35, 8.8)];
    if (i < 2) out.push(light(color.checks, second[i] + 0.35, RESET), sign(pass, second[i] + 0.35, RESET));
    if (i === 2) out.push(light(color.bug, second[i] + 0.4, RESET), sign(fail, second[i] + 0.4, RESET));
    return `<g transform="translate(${x} ${y})">${out.join('')}</g>`;
  };

  const gate = (g, i) => {
    const at = spot(i);
    if (compact) {
      return `<path d="M${ROAD - 76} ${at + 30} H${ROAD + 76}" stroke="var(--mute)" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/>
${lamp(ROAD + 98, at - 6, i)}
<text x="${ROAD + 124}" y="${at - 10}" font-size="19" class="mb t">${g.name}</text>
<text x="${ROAD + 124}" y="${at + 14}" font-size="16" class="b mu">${g.does}</text>`;
    }
    return `<path d="M${at - 80} ${ROAD + 2} V${ROAD - 74} a16 16 0 0 1 16 -16 H${at + 64} a16 16 0 0 1 16 16 V${ROAD + 2}" fill="var(--chip)" stroke="var(--edge)" stroke-width="5" stroke-linejoin="round"/>
${lamp(at, ROAD - 90, i)}
<text x="${at}" y="${ROAD + 34}" font-size="18" text-anchor="middle" class="mb t">${g.name}</text>
<text x="${at}" y="${ROAD + 58}" font-size="16" text-anchor="middle" class="b mu">${g.does}</text>`;
  };

  const face = (fill, blinks, mouth) => brick(tl, { w: BW, h: BH, fill, label: '', blinks, mouth, faceX: 0 });
  const passenger = `<g opacity="0" class="${tl.show(second[2] + 0.35, RESET)}"><g transform="translate(${BW / 2 - 6} ${-BH - 4}) rotate(16)">${bug()}</g></g>`;

  // main, with the change on top of what was there.
  const base = place(END);
  const main = compact
    ? `<g transform="translate(${ROAD} ${END + BH + 4})">${brick(tl, { w: 150, h: BH, fill: color.rules, label: 'main', blinks: [3.1, 7.9, 14.2], labelSize: 20, faceX: 40 })}</g>
<text x="${ROAD + 98}" y="${END - 6}" font-size="19" class="mb t">merged</text><text x="${ROAD + 98}" y="${END + 18}" font-size="16" class="b mu">what passed, and only that</text>`
    : `<g transform="translate(${END} ${ROAD + 56})">${brick(tl, { w: 172, h: 54, fill: color.rules, label: 'main', blinks: [3.1, 7.9, 14.2], labelSize: 20, faceX: 46 })}</g>
<text x="${END}" y="${ROAD + 88}" font-size="16" text-anchor="middle" class="b mu">what passed, and only that</text>`;

  const road = compact
    ? `<path d="M${ROAD} ${START - 20} V${END - 40}" stroke="var(--dot)" stroke-width="10" stroke-linecap="round"/>`
    : `<path d="M56 ${ROAD + 2} H${END - 92}" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>`;
  const confetti = `<g transform="translate(${base.x} ${base.y - BH - 6})">${burst(tl, landed + 0.05, { n: 14, reach: 90, size: 6, life: 1.3, turn: 195, spread: 150, square: true, colors: [color.rules, color.memory, color.checks, color.app, color.accent] })}</g>`;
  // On a phone the bubble would cover the words beside the road, so they say it themselves.
  const says = compact
    ? `<text x="${ROAD + 208}" y="${spot(2) - 10}" font-size="16" opacity="0" class="mb ac ${tl.show(second[2] + 0.9, RESET)}">stopped</text>`
    : `<g transform="translate(${back + 8} ${ROAD - BH - 52})"><g opacity="0" class="${tl.pop(second[2] + 0.9, RESET)}">${bubble('not merged.', { size: 20 })}</g></g>`;

  // The command and its answer, in the program's own words. A second pull request, so a second number.
  const command = compact
    ? ''
    : terminal(tl, {
        x: 810,
        y: 36,
        w: 334,
        h: 94,
        size: 18,
        rows: { whoWidth: 2 },
        scenes: [
          { from: 0, to: 8.8, lines: [{ who: '$', tone: 'you', text: 'istack merge 12', at: 0.3, takes: 0.5 }, { text: 'Merged PR 12 into main', color: 'check', at: landed + 0.1, typed: false }] },
          { from: 8.8, to: RESET + 0.3, lines: [{ who: '$', tone: 'you', text: 'istack merge 13', at: 9.0, takes: 0.5 }, { text: 'Not merged: a check failed', color: 'bug', at: second[2] + 0.5, typed: false }] },
        ],
      });

  const body = [
    compact
      ? `${heading({ eyebrow: 'HOW A CHANGE REACHES MAIN', title: 'One command', size: 44, x: 36, y: 46 })}<text x="33" y="132" font-size="44" letter-spacing="-0.88" class="h ac">merges it.</text>`
      : heading({ eyebrow: 'HOW A CHANGE REACHES MAIN', title: 'One command merges it.', size: 50, y: 52 }),
    command,
    road,
    gates.map(gate).join('\n'),
    main,
    confetti,
    `<g opacity="0" class="${good}">${face(color.app, [2.2, 4.9, 8.1, 13.5], 'smile')}</g>`,
    `<g opacity="0" class="${bad}">${face(color.memory, [9.9, 12.2, 15.4], 'flat')}${passenger}</g>`,
    says,
  ].join('\n');
  return frame({
    ...(compact ? { w: 420, h: 716 } : {}),
    label:
      'One command merges it: istack merge. A change passes four gates. The newest main is brought in first. The pull request says how the change was tried, answers its review and proves its fix. The checks pass: lint, tests and docs. CI passes, if the project has it. Then it lands on main, and the terminal says: Merged PR 12 into main. A second change has a bug in it and is stopped at the checks. The terminal says: Not merged: a check failed.',
    css: tl.css(),
    body,
  });
}
