// Before real people come in: /security-check goes through 33 rules. Claude fixes the two that
// fail, one is the owner's to do, and only then the barrier goes up and people reach the app.
import { brick, burst, color, eyes, frame, hand, heading, terminal, tick, timeline } from './lib.mjs';

const RULES = 33;
const COLS = 11;
const HOLES = [9, 21]; // rules that fail, which Claude fixes
const YOURS = 27; // a rule only the owner can settle, such as a setting in an account

// `compact` is the narrow version for phones: the list on top, the barrier under it.
export function security({ compact = false } = {}) {
  const T = 20;
  const tl = timeline(T);
  const RESET = T - 0.6;
  const until = RESET + 0.3;
  const OPEN = 10.0;

  // The list: one box for each rule. A box turns green when the rule has its proof.
  const card = compact ? { x: 36, y: 212, w: 348, h: 158, step: 28, box: 20 } : { x: 56, y: 194, w: 380, h: 168, step: 30, box: 22 };
  const gridX = (card.w - (COLS * card.step - (card.step - card.box))) / 2;
  const spot = (k) => ({ x: card.x + gridX + (k % COLS) * card.step, y: card.y + 50 + Math.floor(k / COLS) * card.step });
  const reached = (k) => 1.4 + k * 0.115;
  const fixedAt = { [HOLES[0]]: 6.4, [HOLES[1]]: 7.2, [YOURS]: 8.8 };
  const state = (fill, mark, from, to) => `<g opacity="0" class="${tl.anim([[0, { o: 0 }, 'hold'], [from, { o: 1 }, 'hold'], [to, { o: 0 }, 'hold']])}"><rect width="${card.box}" height="${card.box}" rx="6" fill="${fill}" stroke="var(--line)" stroke-width="2.5"/>${mark}</g>`;
  const b = card.box;
  const yes = `<path d="M${b * 0.24} ${b * 0.52} l${b * 0.18} ${b * 0.18} l${b * 0.34} -${b * 0.4}" class="s" stroke-width="3"/>`;
  const no = `<path d="M${b * 0.28} ${b * 0.28} l${b * 0.44} ${b * 0.44} M${b * 0.72} ${b * 0.28} l-${b * 0.44} ${b * 0.44}" class="s" stroke-width="3"/>`;
  const ask = `<text x="${b / 2}" y="${b * 0.76}" font-size="${b * 0.72}" text-anchor="middle" class="mb ln">?</text>`;
  const boxes = Array.from({ length: RULES }, (_, k) => {
    const { x, y } = spot(k);
    const t = reached(k);
    const fix = fixedAt[k];
    const first = fix === undefined ? '' : state(k === YOURS ? color.memory : color.bug, k === YOURS ? ask : no, t, fix);
    return `<g transform="translate(${x} ${y})"><rect width="${b}" height="${b}" rx="6" fill="var(--paper)" stroke="var(--mute)" stroke-width="2.5"/>${first}${state(color.checks, yes, fix ?? t, until)}
${fix === undefined ? '' : `<g transform="translate(${b / 2} ${b / 2})">${burst(tl, fix, { n: 6, reach: 24, size: 4, life: 0.4, colors: [color.checks, '#fff'] })}</g>`}</g>`;
  }).join('');
  const list = `<rect x="${card.x + 7}" y="${card.y + 7}" width="${card.w}" height="${card.h}" rx="16" class="ln"/>
<rect x="${card.x}" y="${card.y}" width="${card.w}" height="${card.h}" rx="16" fill="var(--chip)" class="o" stroke-width="4"/>
<text x="${card.x + gridX}" y="${card.y + 31}" font-size="${compact ? 13 : 14}" class="mb t">33 rules</text>
<text x="${card.x + card.w - gridX}" y="${card.y + 31}" font-size="${compact ? 12 : 13}" text-anchor="end" class="m mu">a proof for each</text>
${boxes}`;
  const done = `<g transform="translate(${card.x + card.w - 222} ${card.y + card.h - 18})"><g opacity="0" class="${tl.pop(9.4, until)}">${tick('33 of 33 answered')}</g></g>`;
  const command = terminal(tl, {
    ...(compact ? { x: 36, y: 150, w: 348, h: 48 } : { x: 56, y: 130, w: 380, h: 50 }),
    size: 16,
    rows: { whoWidth: 2 },
    scenes: [{ lines: [{ who: '>', tone: 'you', text: '/security-check', at: 0.5, takes: 0.6 }] }],
  });

  // Two pointers: Claude fixes the two rules that failed, and you settle the one that is yours.
  const tip = (k) => ({ x: spot(k).x + b * 0.6, y: spot(k).y + b * 0.6 });
  const away = { x: card.x + card.w + (compact ? -30 : 40), y: card.y + card.h + 70 };
  const click = (t, p) => [[t, { ...p, s: 1 }, 'out'], [t + 0.08, { ...p, s: 0.82 }, 'out'], [t + 0.22, { ...p, s: 1 }, 'hold']];
  const tagged = (name, fill, frames) => `<g opacity="0" class="${tl.anim(frames)}">${hand(name, fill, { left: compact })}</g>`;
  const claude = tagged('claude', color.app, [
    [0, { ...away, o: 0 }, 'hold'],
    [5.7, { ...away }, 'io'],
    [6.2, { ...tip(HOLES[0]) }, 'hold'],
    ...click(6.4, tip(HOLES[0])),
    [6.7, { ...tip(HOLES[0]) }, 'io'],
    [7.05, { ...tip(HOLES[1]) }, 'hold'],
    ...click(7.2, tip(HOLES[1])),
    [7.5, { ...tip(HOLES[1]) }, 'in'],
    [8.0, { ...away }, 'hold'],
    [8.05, { ...away, o: 0 }, 'hold'],
  ]);
  const you = tagged('you', color.memory, [
    [0, { ...away, o: 0 }, 'hold'],
    [8.1, { ...away }, 'io'],
    [8.6, { ...tip(YOURS) }, 'hold'],
    ...click(8.8, tip(YOURS)),
    [9.2, { ...tip(YOURS) }, 'in'],
    [9.8, { ...away }, 'hold'],
    [9.85, { ...away, o: 0 }, 'hold'],
  ]);

  // The barrier, the app behind it, and three people who wait until the list is done.
  const g = compact
    ? { ground: 548, left: 24, right: 396, post: 214, arm: 68, app: 312, appW: 164, waits: [44, 84, 124], ends: [272, 312, 352] }
    : { ground: 384, left: 500, right: 1144, post: 800, arm: 150, app: 1010, appW: 240, waits: [530, 578, 626], ends: [945, 1010, 1075] };
  const PIVOT = 58;
  const stripes = Array.from({ length: Math.floor(g.arm / 30) }, (_, i) => `<rect x="${-g.arm + 12 + i * 30}" y="-7" width="15" height="14" fill="#fff"/>`).join('');
  const lift = tl.anim([[OPEN, { r: 0 }, 'io'], [OPEN + 0.6, { r: 78 }, 'hold'], [RESET, { r: 78 }, 'io'], [until, { r: 0 }, 'hold']]);
  const sign = (text, fill, cls) => `<g class="${cls}"><rect x="-36" y="${-PIVOT - 50}" width="80" height="28" rx="8" class="ln"/><rect x="-40" y="${-PIVOT - 54}" width="80" height="28" rx="8" fill="${fill}" class="o" stroke-width="3.5"/>
<text y="${-PIVOT - 35}" font-size="14" letter-spacing="1" text-anchor="middle" class="mb ln">${text}</text></g>`;
  const barrier = `<g transform="translate(${g.post} ${g.ground})">
<g transform="translate(0 ${-PIVOT})"><g class="${lift}"><clipPath id="arm"><rect x="${-g.arm}" y="-7" width="${g.arm}" height="14" rx="7"/></clipPath>
<rect x="${-g.arm}" y="-7" width="${g.arm}" height="14" rx="7" fill="${color.bug}"/><g clip-path="url(#arm)">${stripes}</g>
<rect x="${-g.arm}" y="-7" width="${g.arm}" height="14" rx="7" fill="none" class="o" stroke-width="3.5"/></g></g>
<rect x="-9" y="${-PIVOT - 12}" width="18" height="${PIVOT + 12}" rx="5" fill="var(--chip)" class="o" stroke-width="4"/>
${sign('closed', color.bug, tl.anim([[0, { o: 1 }, 'hold'], [OPEN, { o: 0 }, 'hold'], [until, { o: 1 }, 'hold']]))}
${sign('open', color.checks, tl.anim([[0, { o: 0 }, 'hold'], [OPEN, { o: 1 }, 'hold'], [until, { o: 0 }, 'hold']]))}</g>`;
  const person = (fill, i) => {
    const from = g.waits[i];
    const to = g.ends[i];
    const go = OPEN + 0.7 + (2 - i) * 0.55; // the one nearest the barrier goes first
    const gate = g.post - 34;
    const edge = g.app - g.appW / 2 - 26;
    const bob = (t) => [[t, { x: from, y: 0 }, 'out'], [t + 0.14, { x: from, y: -8 }, 'in'], [t + 0.28, { x: from, y: 0 }, 'hold']];
    const walk = tl.anim([
      [0, { x: from, y: 0, o: 0 }, 'hold'],
      [0.3 + i * 0.15, { x: from, y: 0, o: 1 }, 'hold'],
      ...bob(2.2 + i * 1.3),
      ...bob(6.0 + i * 0.9),
      [go, { x: from, y: 0 }, 'out'],
      [go + 0.25, { x: (from + gate) / 2, y: -16 }, 'in'],
      [go + 0.5, { x: gate, y: 0 }, 'out'],
      [go + 0.75, { x: (gate + edge) / 2, y: -16 }, 'in'],
      [go + 1.0, { x: edge, y: 0 }, 'out'],
      [go + 1.35, { x: (edge + to) / 2, y: -96 }, 'in'],
      [go + 1.65, { x: to, y: -60, sx: 1, sy: 1 }, 'out'],
      [go + 1.75, { x: to, y: -60, sx: 1.1, sy: 0.84 }, 'io'],
      [go + 1.95, { x: to, y: -60, sx: 1, sy: 1 }, 'hold'],
      [RESET, { x: to, y: -60, o: 1 }],
      [until, { x: to, y: -60, o: 0 }, 'hold'],
    ]);
    return `<g transform="translate(0 ${g.ground})"><g opacity="0" class="${walk}"><ellipse cx="4" cy="-14" rx="17" ry="17" class="ln"/><circle cy="-18" r="17" fill="${fill}" class="o" stroke-width="4"/>
<g transform="translate(1 -20)">${eyes(tl, { gap: 7, size: 3.6, blinks: [3.1 + i * 1.7, 12.4 + i * 0.9, 16.2 - i] })}<path d="M-5 6 Q0 10 5 6" class="s" stroke-width="3"/></g></g></g>`;
  };
  const people = [color.rules, '#B9A2FF', color.memory].map(person).join('');
  const cheer = tl.anim([[OPEN + 3.2, { y: 0 }, 'out'], [OPEN + 3.35, { y: -6 }, 'in'], [OPEN + 3.5, { y: 0 }, 'hold']]);
  const app = `<g transform="translate(${g.app} ${g.ground})"><g class="${cheer}">${brick(tl, { w: g.appW, h: 60, fill: color.app, label: 'your app', labelSize: compact ? 15 : 21, faceX: compact ? 50 : undefined, blinks: [1.9, 7.4, 11.1, 15.3] })}</g></g>`;
  const ground = `<path d="M${g.left} ${g.ground + 2} H${g.right}" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>`;

  const title = compact
    ? `${heading({ eyebrow: 'BEFORE REAL PEOPLE COME IN', title: '33 rules,', size: 44, x: 36, y: 46 })}<text x="33" y="132" font-size="44" letter-spacing="-0.88" class="h ac">a proof for each.</text>`
    : heading({ eyebrow: 'BEFORE REAL PEOPLE COME IN', title: '33 rules, a proof for each.', size: 50, y: 52 });
  const body = [title, command, list, done, ground, app, barrier, people, claude, you].join('\n');
  return frame({
    ...(compact ? { w: 420, h: 584 } : {}),
    label:
      'Before real people come in: the command /security-check. A list of 33 rules fills with ticks, one for each rule that has its proof. Two rules fail, and Claude fixes them. One is yours to settle, and you do. With all 33 answered, the barrier in front of your app goes up, the sign turns from closed to open, and three people who were waiting walk in.',
    css: tl.css(),
    body,
  });
}
