// The banner at the top of the README: one feature goes through scope, build, try, check and merge,
// then a bug that has been here before bounces off the checks and comes back as a rule.
import { brick, bubble, bug, burst, color, frame, heading, pointer, steps, terminal, tick, timeline } from './lib.mjs';

// `compact` is the narrow version for phones: the words on top, the stack below, no terminal.
export function hero({ compact = false } = {}) {
  const D = 3.6; // how long TRY takes; everything after BUILD starts this much later
  const T = 24 + D;
  const tl = timeline(T);
  const CX = 850; // middle of the stack
  const GROUND = 374;
  const BH = 60;
  const at = (level) => GROUND - level * BH; // bottom edge of the brick on that level
  const LAND = 6.6; // the second "your app" lands
  const GONE = [[23.1 + D, { o: 1 }], [23.6 + D, { o: 0 }, 'hold']]; // the reset before the loop starts again

  // Every brick below gives a little when the new one lands on top.
  const give = (level) => {
    const d = (3 - level) * 0.03;
    return tl.anim([[LAND + d, { sy: 1 }, 'out'], [LAND + d + 0.09, { sy: 0.94 }, 'out'], [LAND + d + 0.24, { sy: 1.02 }, 'io'], [LAND + d + 0.38, { sy: 1 }, 'hold']]);
  };
  const layer = (level, inner) => `<g transform="translate(${CX} ${at(level)})"><g class="${give(level)}">${inner}</g></g>`;

  const brows = `<g opacity="0" class="${tl.show(16.0 + D, 19.4 + D, 0.12)}"><path d="M-27 -17 L-9 -10 M27 -17 L9 -10" class="s" stroke-width="4.5"/></g>`;
  const hop = tl.anim([[13.1 + D, { y: 0 }, 'out'], [13.25 + D, { y: -9 }, 'in'], [13.4 + D, { y: 0 }, 'out'], [13.5 + D, { y: -4 }, 'in'], [13.6 + D, { y: 0 }, 'hold']]);

  const rules = layer(0, brick(tl, { fill: color.rules, label: 'CLAUDE.md', mouth: 'flat', blinks: [2.1, 9.4, 14.2, 20.6, 25.3], extra: '<g fill="none" stroke="var(--line)" stroke-width="3"><circle cx="-17" r="11.5"/><circle cx="17" r="11.5"/><path d="M-5.5 0 h11"/></g>' }));
  const memory = layer(1, `<g class="${hop}">${brick(tl, { fill: color.memory, label: 'docs/', blinks: [3.3, 7.7, 12.9, 18.1, 22.2, 26.1], extra: '<ellipse cx="-30" cy="8" rx="6" ry="4" fill="#FF8552" opacity=".55"/><ellipse cx="30" cy="8" rx="6" ry="4" fill="#FF8552" opacity=".55"/>' })}</g>`);
  const checks = layer(2, brick(tl, { fill: color.checks, label: 'harness/', mouth: 'flat', blinks: [1.2, 5.6, 11.8, 16.4, 24.9], extra: brows }));

  // "your app" comes down on a clamp, is let go just above the stack, and lands with a squash.
  const lower = [[0, { y: -300, o: 1 }, 'hold'], [5.1, { y: -300 }, 'io'], [6.25, { y: -24 }, 'hold'], [6.45, { y: -24 }, 'in']];
  const app = tl.anim([
    ...lower,
    [LAND, { y: 0, sx: 1, sy: 1 }, 'out'],
    [LAND + 0.1, { y: 0, sx: 1.06, sy: 0.86 }, 'out'],
    [LAND + 0.26, { y: 0, sx: 0.97, sy: 1.06 }, 'io'],
    [LAND + 0.4, { y: 0, sx: 1, sy: 1 }, 'hold'],
    ...GONE,
  ]);
  const clamp = tl.anim([...lower.slice(0, 3), [6.45, { y: -24 }, 'io'], [7.5, { y: -300 }, 'hold']]);
  const top = at(3) - BH;
  const crane = `<g transform="translate(${CX} 0)"><g class="${clamp}" transform="translate(0 -300)">
<path d="M0 -400 V${top - 10}" stroke="var(--text)" stroke-width="4"/>
<rect x="-21" y="${top - 13}" width="42" height="15" rx="4" fill="var(--text)"/></g></g>`;
  // TRY: a pointer clicks the app twice, the app gives under each click, and "tried" joins the ticks.
  const CLICKS = [9.2, 10.0];
  const press = tl.anim(CLICKS.flatMap((t) => [[t, { sx: 1, sy: 1 }, 'out'], [t + 0.08, { sx: 1.03, sy: 0.9 }, 'out'], [t + 0.24, { sx: 0.99, sy: 1.04 }, 'io'], [t + 0.36, { sx: 1, sy: 1 }, 'hold']]));
  const appBrick = `<g transform="translate(${CX} ${at(3)})"><g class="${app}"><g class="${press}">${brick(tl, { fill: color.app, label: 'your app', blinks: [7.6, 11.2, 15.7, 19.9, 23.4] })}</g></g></g>`;
  const SPOT = [CX + 30, at(3) - 24]; // where the pointer clicks
  const AWAY = [SPOT[0] + 46, SPOT[1] - 104]; // it comes from above and leaves there, clear of the faces below
  const hand = tl.anim([
    [0, { x: AWAY[0], y: AWAY[1], o: 0 }, 'hold'],
    [8.3, { x: AWAY[0], y: AWAY[1], o: 0 }, 'out'],
    [9.05, { x: SPOT[0], y: SPOT[1], s: 1, o: 1 }, 'hold'],
    ...CLICKS.flatMap((t) => [[t, { x: SPOT[0], y: SPOT[1], s: 1, o: 1 }, 'out'], [t + 0.08, { x: SPOT[0], y: SPOT[1], s: 0.82, o: 1 }, 'out'], [t + 0.22, { x: SPOT[0], y: SPOT[1], s: 1, o: 1 }, 'hold']]),
    [10.6, { x: SPOT[0], y: SPOT[1], o: 1 }, 'in'],
    [11.2, { x: AWAY[0], y: AWAY[1], o: 0 }, 'hold'],
  ]);
  const rings = CLICKS.map((t) => `<circle r="20" fill="none" stroke="#fff" stroke-width="5" opacity="0" class="${tl.anim([[0, { s: 0.2, o: 0 }, 'hold'], [t, { s: 0.2, o: 1 }, 'out'], [t + 0.45, { s: 1.5, o: 0 }, 'hold']])}"/>`).join('');
  const tryIt = `<g transform="translate(${SPOT[0]} ${SPOT[1]})">${rings}</g><g opacity="0" class="${hand}">${pointer()}</g>`;
  const dust = `<g transform="translate(${CX - 150} ${at(3)})">${burst(tl, LAND, { n: 4, reach: 34, spread: 80, turn: 150, size: 4, life: 0.5 })}</g>
<g transform="translate(${CX + 150} ${at(3)})">${burst(tl, LAND, { n: 4, reach: 34, spread: 80, turn: -50, size: 4, life: 0.5 })}</g>`;

  // CHECK: a glint runs over the new brick, then three ticks.
  const glint = tl.anim([[0, { x: -230, o: 0 }, 'hold'], [8.6 + D, { x: -230, o: 1 }, 'io'], [9.7 + D, { x: 230, o: 1 }, 'hold'], [9.75 + D, { x: 230, o: 0 }, 'hold']]);
  const scan = `<clipPath id="appclip"><rect x="${CX - 165}" y="${top}" width="330" height="${BH}" rx="15"/></clipPath>
<g clip-path="url(#appclip)"><g transform="translate(${CX} ${top})"><g opacity="0" class="${glint}"><path d="M-22 -4 h22 l-18 68 h-22 z" fill="#fff" opacity=".5"/><path d="M12 -4 h7 l-18 68 h-7 z" fill="#fff" opacity=".5"/></g></g></g>`;
  const ticks = [['tried', 10.5], ['lint', 10.6 + D], ['tests', 11.1 + D], ['docs', 11.6 + D]]
    .map(([name, when], i) => `<g transform="translate(1040 ${107 + i * 44})"><g opacity="0" class="${tl.pop(when, 12.3 + D)}"><g transform="translate(0 -17)">${tick(name)}</g></g></g>`)
    .join('');

  // MERGE: confetti, and docs/ gets a note stuck on it.
  const confetti = `<g transform="translate(${CX} 126)">${burst(tl, 12.5 + D, { n: 16, reach: 130, size: 7, life: 1.5, turn: 195, spread: 150, square: true, colors: [color.rules, color.memory, color.checks, color.app, color.accent] })}</g>`;
  const sticker = (text, fill, x, y, turn, when) => {
    const w = text.length * 9 + 22;
    const cls = tl.anim([[0, { s: 0, o: 0 }, 'hold'], [when, { s: 0, r: turn - 30, o: 1 }, 'back'], [when + 0.4, { s: 1, r: turn, o: 1 }, 'hold'], ...GONE.map(([t, p, e]) => [t, { ...p, s: 1, r: turn }, e])]);
    return `<g transform="translate(${x} ${y})"><g opacity="0" class="${cls}"><rect x="${-w / 2 + 4}" y="-11" width="${w}" height="30" rx="7" class="ln"/><rect x="${-w / 2}" y="-15" width="${w}" height="30" rx="7" fill="${fill}" class="o" stroke-width="3.5"/><text y="5" font-size="15" text-anchor="middle" class="mb ln">${text}</text></g></g>`;
  };
  const note = sticker('+1 note', '#fff', CX + 192, at(1) - 44, 7, 13.3 + D);

  // LEARN: the bug dives for the app, the checks put a dome over it, and the bug ends up a rule.
  const HIT = 16.5 + D;
  const dome = `<path d="M${CX - 186} ${at(3) + 4} A186 112 0 0 1 ${CX + 186} ${at(3) + 4}" fill="none" stroke="${color.checks}" stroke-width="6" stroke-linecap="round"`;
  const shield = `${dome} stroke-dasharray="2 15" opacity="0" class="${tl.show(15.9 + D, 17.8 + D, 0.2)}"/>
${dome} opacity="0" class="${tl.anim([[0, { o: 0 }, 'hold'], [HIT, { o: 1 }, 'out'], [HIT + 0.5, { o: 0 }, 'hold']])}"/>`;
  const fly = tl.anim([
    [0, { x: 1270, y: -64, r: 20, o: 0 }, 'hold'],
    [15.3 + D, { x: 1270, y: -64, r: 20, o: 1 }, 'in'],
    [HIT, { x: 983, y: 92, r: 35, o: 1 }, 'out'],
    [HIT + 0.42, { x: 1068, y: 34, r: 260, o: 1 }, 'in'],
    [HIT + 1.0, { x: 1122, y: 352, r: 540, o: 1 }, 'out'],
    [HIT + 1.14, { x: 1127, y: 336, r: 540, o: 1 }, 'in'],
    [HIT + 1.28, { x: 1130, y: 352, r: 540, o: 1 }, 'hold'],
    [19.0 + D, { x: 1130, y: 352, r: 540, o: 1 }, 'hold'],
    [19.05 + D, { x: 1130, y: 352, r: 540, o: 0 }, 'hold'],
  ]);
  const dizzy = `<g transform="translate(1130 316)"><g opacity="0" class="${tl.show(17.9 + D, 19.0 + D, 0.1)}"><g class="${tl.anim([[0, { r: 0 }], [1.2, { r: 360 }]], { T: 1.2 })}">
<path d="M-20 0 l3 -7 l3 7 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 z" fill="${color.memory}" class="o" stroke-width="3"/>
<path d="M14 -2 l2 -5 l2 5 l5 1 l-4 3 l1 5 l-4 -3 l-4 3 l1 -5 l-4 -3 z" fill="${color.memory}" class="o" stroke-width="3"/></g></g></g>`;
  const bonk = `<g transform="translate(972 104)">${burst(tl, HIT, { n: 8, reach: 40, size: 5, life: 0.45, colors: [color.memory, '#fff'] })}</g>`;
  const poof = `<g transform="translate(1130 350)">${burst(tl, 19.0 + D, { n: 9, reach: 44, size: 8, life: 0.6, colors: ['var(--mute)', 'var(--dot)'] })}</g>`;
  const ruleHop = tl.anim([
    [0, { x: 1130, y: 346, s: 0, o: 0 }, 'hold'],
    [19.05 + D, { x: 1130, y: 346, s: 0, r: 0, o: 1 }, 'back'],
    [19.45 + D, { x: 1130, y: 340, s: 1, r: 0, o: 1 }, 'hold'],
    [19.75 + D, { x: 1130, y: 340, s: 1, r: 0, o: 1 }, 'out'],
    [20.05 + D, { x: 1068, y: 168, s: 1, r: -14, o: 1 }, 'in'],
    [20.35 + D, { x: CX + 192, y: at(2) - 42, s: 1.25, r: -7, o: 1 }, 'out'],
    [20.5 + D, { x: CX + 192, y: at(2) - 42, s: 1, r: -7, o: 1 }, 'hold'],
    ...GONE.map(([t, p, e]) => [t, { ...p, x: CX + 192, y: at(2) - 42, s: 1, r: -7 }, e]),
  ]);
  const rule = `<g opacity="0" class="${ruleHop}"><rect x="-37" y="-11" width="82" height="30" rx="7" class="ln"/><rect x="-41" y="-15" width="82" height="30" rx="7" fill="${color.checks}" class="o" stroke-width="3.5"/><text y="5" font-size="15" text-anchor="middle" class="mb ln">+1 rule</text></g>`;
  const phew = `<g transform="translate(672 ${at(3) - 20})"><g opacity="0" class="${tl.pop(20.9 + D, 22.6 + D)}">${bubble('phew.')}</g></g>`;
  const nope = `<g transform="translate(672 234)"><g opacity="0" class="${tl.pop(HIT + 0.15, 18.6 + D)}">${bubble('nope.')}</g></g>`;

  const left = [
    heading({ eyebrow: 'A CLAUDE CODE TEMPLATE', title: 'istack', size: 92, lines: [['Claude writes the code.'], ['The repo keeps it honest.', 'ac']] }),
    steps(tl, { x: 56, y: 246, w: 68, gap: 12, names: ['SCOPE', 'BUILD', 'TRY', 'CHECK', 'MERGE', 'LEARN'], times: [0, 4, 8, 8 + D, 12 + D, 15 + D], end: 22 + D }),
    terminal(tl, {
      x: 56,
      y: 298,
      w: 470,
      h: 86,
      scenes: [
        { from: 0, to: 4, lines: [{ who: 'you', text: 'build me a bill splitter', at: 0.5 }, { who: 'claude', text: 'one page of scope. yes?', at: 2.2 }] },
        { from: 4, to: 8, lines: [{ who: 'you', text: 'yes.', at: 4.4, takes: 0.4 }, { who: 'claude', text: 'spec. branch. build.', at: 5.0 }] },
        { from: 8, to: 8 + D, lines: [{ who: 'claude', text: 'opens the app. splits 90 by 3.', at: 8.3, takes: 1.0 }, { who: 'claude', text: '30.00 each. it works.', at: 10.2, takes: 0.8 }] },
        { from: 8 + D, to: 12 + D, lines: [{ who: 'check', text: 'lint. tests. docs.', at: 8.4 + D }, { who: 'check', text: 'pass. pass. pass.', at: 10.3 + D, takes: 1.5 }] },
        { from: 12 + D, to: 15 + D, lines: [{ who: 'claude', text: 'istack merge 1. merged.', at: 12.1 + D, takes: 0.8 }, { who: 'docs', text: 'wrote down what and why.', at: 13.0 + D }] },
        { from: 15 + D, to: 23.6 + D, lines: [{ who: 'bug', text: 'psst. remember me?', at: 15.4 + D }, { who: 'check', text: "nope. you're a lint rule now.", at: 17.1 + D }] },
      ],
    }),
  ].join('\n');

  const ground = `<path d="M628 ${GROUND + 2} H1172" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>
<text x="1168" y="${GROUND + 26}" font-size="13" letter-spacing="2" text-anchor="end" class="mb mu">main</text>`;

  // On the narrow version the heading sits above the stack, so the brick comes down from a beam under it.
  const BEAM = 50;
  const hung = (inner) => (compact ? `<g clip-path="url(#below)">${inner}</g>` : inner);
  const beam = compact
    ? `<clipPath id="below"><rect x="0" y="${BEAM}" width="1400" height="600"/></clipPath>
<path d="M${CX - 170} ${BEAM} H${CX + 170}" stroke="var(--text)" stroke-width="6" stroke-linecap="round" opacity="0" class="${tl.show(0.2, 7.6)}"/>`
    : '';
  const scene = [ground, beam, hung(crane), rules, memory, checks, hung(appBrick), scan, dust, tryIt, note, ticks, confetti, shield, bonk, `<g opacity="0" class="${fly}">${bug()}</g>`, dizzy, poof, rule, nope, phew].join('\n');
  const title = heading({ eyebrow: 'A CLAUDE CODE TEMPLATE', title: 'istack', size: 92, lines: [['Claude writes the code.'], ['The repo keeps it honest.', 'ac']] });
  const body = compact ? `${title}\n<g transform="translate(-542 226)">${scene}</g>` : `${left}\n${scene}`;
  return frame({
    ...(compact ? { w: 680, h: 650 } : {}),
    label:
      'istack: a stack of three bricks named CLAUDE.md, docs/ and harness/. You ask for a bill splitter, Claude asks for one yes on the scope, and a brick named "your app" is lowered onto the stack. Claude opens the app and tries it. The checks pass, the work is merged and docs/ gets a note. Then a bug that has been here before dives at the app, bounces off the checks, and is turned into one more rule.',
    css: tl.css(),
    body,
  });
}
