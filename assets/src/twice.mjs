// The kit's one idea as a three-panel comic: the first time a bug shows up it gets a failing test
// and a fix, the second time it is turned into a check, and the third time it bounces off.
import { W, brick, bubble, bug, burst, color, frame, heading, tick, timeline } from './lib.mjs';

// `compact` is the narrow version for phones: the three panels under each other.
export function twice({ compact = false } = {}) {
  const T = 19;
  const tl = timeline(T);
  const PW = 348;
  const PH = 236;
  const PY = 138;
  const RESET = T - 0.6;
  const gone = (p = {}) => [[RESET, { ...p, o: 1 }], [RESET + 0.3, { ...p, o: 0 }, 'hold']];

  const panel = (i, name, from, to, caption, inner) => {
    const [x, y] = compact ? [36, 150 + i * (PH + 30)] : [56 + i * (PW + 22), PY];
    const now = tl.anim([[0, { o: 0 }, 'hold'], [from, { o: 1 }, 'hold'], [to, { o: 0 }, 'hold']]);
    const done = tl.anim([[0, { o: 0 }, 'hold'], [to, { o: 1 }, 'hold'], [RESET + 0.3, { o: 0 }, 'hold']]);
    const tab = (fill, cls, extra) =>
      `<g ${extra}><rect x="18" y="-15" width="${name.length * 10.4 + 26}" height="30" rx="8" fill="${fill}" class="o" stroke-width="3"/><text x="31" y="5" font-size="13" letter-spacing="2" class="mb ${cls}">${name}</text></g>`;
    return `<g transform="translate(${x} ${y})">
<clipPath id="p${i}"><rect width="${PW}" height="${PH}" rx="16"/></clipPath>
<rect x="7" y="7" width="${PW}" height="${PH}" rx="16" class="ln"/>
<rect width="${PW}" height="${PH}" rx="16" fill="var(--chip)" class="o" stroke-width="4"/>
<g clip-path="url(#p${i})"><path d="M0 188 H${PW}" stroke="var(--line)" stroke-width="4"/><rect y="190" width="${PW}" height="${PH - 190}" fill="var(--paper)"/>${inner}</g>
<text x="20" y="219" font-size="14.5" class="mb t">${caption}</text>
${tab('var(--chip)', 'mu', '')}${tab(color.checks, 'ln', `class="${done}"`)}${tab(color.accent, 'cr', `opacity="0" class="${now}"`)}
</g>`;
  };

  const critter = (cls) => `<g opacity="0" class="${cls}"><g transform="scale(1.6)">${bug()}</g></g>`;
  const at = (x, y, inner, scale = 1) => `<g transform="translate(${x} ${y})${scale === 1 ? '' : ` scale(${scale})`}">${inner}</g>`;
  const FLOOR = 142; // where a bug's middle is when it stands on the panel's floor

  // 1. Once: the test fails, then it passes, and the bug is gone.
  const fixAt = 3.7;
  const p1 = [
    critter(tl.anim([[0, { x: 92, y: FLOOR, s: 0, o: 0 }, 'hold'], [0.6, { x: 92, y: FLOOR, s: 0, o: 1 }, 'back'], [1.0, { x: 92, y: FLOOR, s: 1, o: 1 }, 'hold'], [fixAt, { x: 92, y: FLOOR, s: 1, r: 0, o: 1 }, 'out'], [fixAt + 0.35, { x: 92, y: FLOOR - 26, s: 1, r: 180, o: 1 }, 'in'], [fixAt + 0.6, { x: 92, y: FLOOR + 8, s: 0.6, r: 180, o: 0 }, 'hold']])),
    at(112, 92, `<g opacity="0" class="${tl.pop(1.1, 2.6)}">${bubble('hi.', { size: 30 })}</g>`),
    at(158, 122, `<g opacity="0" class="${tl.pop(2.3, fixAt + 0.3)}">${tick('test fails', { fill: color.bug, cross: true })}</g>`, 1.15),
    at(158, 122, `<g opacity="0" class="${tl.anim([[0, { s: 0, o: 0 }, 'hold'], [fixAt, { s: 0, o: 1 }, 'back'], [fixAt + 0.35, { s: 1, o: 1 }, 'hold'], ...gone({ s: 1 })])}">${tick('test passes')}</g>`, 1.15),
    at(92, FLOOR, burst(tl, fixAt + 0.5, { n: 8, reach: 52, size: 8, colors: ['var(--mute)'] })),
  ].join('');

  // 2. Twice: the same bug again, so it gets stamped into a lint rule.
  const stampAt = 8.6;
  const SX = 174;
  const p2 = [
    critter(tl.anim([[0, { x: SX, y: FLOOR, s: 0, o: 0 }, 'hold'], [6.0, { x: SX, y: FLOOR, s: 0, o: 1 }, 'back'], [6.4, { x: SX, y: FLOOR, s: 1, o: 1 }, 'hold'], [stampAt, { x: SX, y: FLOOR, s: 1, o: 0 }, 'hold']])),
    at(196, 92, `<g opacity="0" class="${tl.pop(6.5, 8.0)}">${bubble('me again.', { size: 24 })}</g>`),
    at(SX, 148, `<g opacity="0" class="${tl.anim([[0, { s: 0, o: 0 }, 'hold'], [stampAt, { s: 1, r: 0, o: 1 }, 'hold'], [stampAt + 0.5, { s: 1.15, r: -5, o: 1 }, 'back'], [stampAt + 0.75, { s: 1, r: -5, o: 1 }, 'hold'], ...gone({ s: 1, r: -5 })])}">${at(-88, -22, tick('lint rule'), 1.3)}</g>`),
    at(SX, 160, burst(tl, stampAt, { n: 10, reach: 90, size: 6, life: 0.5, spread: 180, turn: 180, colors: [color.memory, '#fff'] })),
    `<g opacity="0" class="${tl.anim([[0, { x: SX, y: -190, o: 0 }, 'hold'], [7.95, { x: SX, y: -190, o: 1 }, 'in'], [stampAt, { x: SX, y: 0, o: 1 }, 'hold'], [stampAt + 0.45, { x: SX, y: 0, o: 1 }, 'io'], [stampAt + 1.1, { x: SX, y: -200, o: 1 }, 'hold'], [stampAt + 1.15, { x: SX, y: -200, o: 0 }, 'hold']])}">
<rect x="-15" y="-40" width="30" height="170" rx="9" fill="${color.app}" class="o" stroke-width="4"/>
<rect x="-92" y="116" width="184" height="30" rx="10" class="ln"/><rect x="-92" y="136" width="184" height="50" rx="7" fill="${color.checks}" class="o" stroke-width="4"/>
<text y="168" font-size="17" letter-spacing="2" text-anchor="middle" class="mb ln">LINT RULE</text></g>`,
  ].join('');

  // 3. Third time: the checks know this one.
  const hit = 13.3;
  const brows = `<g opacity="0" class="${tl.show(12.6, 15.6, 0.12)}"><path d="M-27 -17 L-9 -10 M27 -17 L9 -10" class="s" stroke-width="4.5"/></g>`;
  const p3 = [
    at(226, 188, brick(tl, { w: 216, h: 60, fill: color.checks, label: 'harness/', mouth: 'flat', blinks: [1.5, 7.2, 16.6], extra: brows, faceX: 66 })),
    at(268, 112, `<g opacity="0" class="${tl.anim([[0, { s: 0, o: 0 }, 'hold'], [stampAt + 1.3, { s: 0, r: -20, o: 1 }, 'back'], [stampAt + 1.7, { s: 1, r: 5, o: 1 }, 'hold'], ...gone({ s: 1, r: 5 })])}">${at(-70, -17, tick('lint rule', { fill: '#fff' }))}</g>`),
    critter(tl.anim([[0, { x: -70, y: 92, o: 0 }, 'hold'], [12.3, { x: -70, y: 92, r: 80, o: 1 }, 'in'], [hit, { x: 76, y: 148, r: 80, o: 1 }, 'out'], [hit + 0.5, { x: 30, y: 78, r: -170, o: 1 }, 'in'], [hit + 1.0, { x: -80, y: 150, r: -430, o: 1 }, 'hold'], [hit + 1.05, { x: -80, y: 150, o: 0 }, 'hold']])),
    at(114, 150, burst(tl, hit, { n: 8, reach: 46, size: 6, life: 0.45, colors: [color.memory, '#fff'] })),
    at(214, 124, `<g opacity="0" class="${tl.pop(hit + 0.15, 16.6)}">${bubble('nope.', { size: 26 })}</g>`),
  ].join('');

  const body = [
    compact
      ? `${heading({ eyebrow: 'THE ONE IDEA', title: 'Once is a fix.', size: 44, x: 36, y: 46 })}<text x="33" y="132" font-size="44" letter-spacing="-0.88" class="h ac">Twice is a rule.</text>`
      : heading({ eyebrow: 'THE ONE IDEA', title: 'Once is a fix. Twice is a rule.', size: 50, y: 52 }),
    panel(0, 'ONCE', 0.4, 5.6, 'A failing test first, then the fix.', p1),
    panel(1, 'TWICE', 5.6, 11.6, 'Same mistake again: make it a check.', p2),
    panel(2, 'THIRD TIME', 11.6, 17.2, 'Refused before it can merge.', p3),
  ].join('\n');
  return frame({
    ...(compact ? { w: 420, h: 150 + 3 * (PH + 30) } : {}),
    label:
      'Once is a fix, twice is a rule: a comic in three panels. Once: a bug says hi, a test fails, the fix makes it pass. Twice: the same bug comes back and is stamped into a lint rule. Third time: the bug flies at the harness brick, which says nope, and it bounces off before it can merge.',
    css: tl.css(),
    body,
  });
}
