// Claude tries it first: the tests pass, Claude opens the app anyway and finds what they missed,
// fixes it, tries again, and writes what it did and saw into the pull request.
import { bug, burst, color, eyes, frame, hand, heading, terminal, tick, timeline } from './lib.mjs';

// `compact` is the narrow version for phones: the app on top, the pull request under it.
export function tryIt({ compact = false } = {}) {
  const T = 19;
  const tl = timeline(T);
  const RESET = T - 0.6;
  const until = RESET + 0.3;
  const win = compact ? { x: 36, y: 158, w: 348, h: 236 } : { x: 56, y: 132, w: 420, h: 256 };
  const pr = compact ? { x: 36, y: 474, w: 348, h: 184, size: 13 } : { x: 664, y: 150, w: 480, h: 196, size: 15 };
  const pill = compact ? [[36, 412], [200, 412]] : [[500, 178], [500, 228]];

  // The app: a bill splitter with two boxes, a button and an answer.
  const f1 = { x: 24, w: compact ? 104 : 150 };
  const f2 = { x: f1.x + f1.w + 14, w: compact ? 86 : 110 };
  const btn = { x: win.w - 24 - 76, w: 76 };
  const ROW = 124; // top of the boxes
  const box = (f, label, value, at) => `<text x="${f.x}" y="${ROW - 9}" font-size="13" class="m mu">${label}</text>
<rect x="${f.x}" y="${ROW}" width="${f.w}" height="40" rx="9" fill="var(--paper)" stroke="var(--line)" stroke-width="3"/>
<g opacity="0" class="${tl.show(at, until, 0.08)}"><text x="${f.x + 13}" y="${ROW + 27}" font-size="19" class="mb t">${value}</text></g>`;
  const CLICKS = [4.1, 8.1];
  const push = tl.anim(CLICKS.flatMap((t) => [[t, { s: 1 }, 'out'], [t + 0.08, { s: 0.9 }, 'out'], [t + 0.26, { s: 1 }, 'hold']]));
  const button = `<g transform="translate(${btn.x + btn.w / 2} ${ROW + 20})"><g class="${push}">
<rect x="${-btn.w / 2 + 4}" y="-16" width="${btn.w}" height="40" rx="10" class="ln"/>
<rect x="${-btn.w / 2}" y="-20" width="${btn.w}" height="40" rx="10" fill="${color.accent}" class="o" stroke-width="3.5"/>
<text y="6" font-size="16" text-anchor="middle" class="mb cr">Split</text></g></g>`;
  const answer = (text, fill, from, to) => `<g transform="translate(24 ${ROW + 98})"><g opacity="0" class="${tl.pop(from, to)}"><text font-size="34" letter-spacing="-0.6" class="h" fill="${fill}">${text}</text></g></g>`;
  const shake = tl.anim([[4.3, { x: 0 }], [4.36, { x: -7 }], [4.44, { x: 6 }], [4.52, { x: -4 }], [4.6, { x: 3 }], [4.68, { x: 0 }, 'hold']]);
  const bugAt = { x: win.w - 62, y: ROW + 86 };
  const pest = tl.anim([
    [0, { ...bugAt, s: 0, o: 0 }, 'hold'],
    [4.5, { ...bugAt, s: 0, o: 1 }, 'back'],
    [4.9, { ...bugAt, s: 1.5, o: 1 }, 'hold'],
    [6.6, { ...bugAt, s: 1.5, r: 0, o: 1 }, 'out'],
    [7.2, { x: bugAt.x + 150, y: bugAt.y - 210, s: 1.1, r: 400, o: 1 }, 'hold'],
    [7.25, { x: bugAt.x + 150, y: bugAt.y - 210, s: 1.1, r: 400, o: 0 }, 'hold'],
  ]);
  const flash = `<rect x="2" y="40" width="${win.w - 4}" height="${win.h - 42}" rx="14" fill="#fff" opacity="0" class="${tl.anim([[0, { o: 0 }, 'hold'], [9.0, { o: 0.9 }, 'out'], [9.32, { o: 0 }, 'hold']])}"/>`;
  const app = `<g transform="translate(${win.x} ${win.y})"><g class="${shake}">
<clipPath id="win"><rect width="${win.w}" height="${win.h}" rx="16"/></clipPath>
<rect x="7" y="7" width="${win.w}" height="${win.h}" rx="16" class="ln"/>
<rect width="${win.w}" height="${win.h}" rx="16" fill="var(--chip)" class="o" stroke-width="4"/>
<g clip-path="url(#win)"><rect width="${win.w}" height="40" fill="${color.app}"/><path d="M0 40 H${win.w}" stroke="var(--line)" stroke-width="4"/>
<rect x="14" y="8" width="${win.w - 28}" height="6" rx="3" fill="#fff" opacity=".38"/></g>
<rect width="${win.w}" height="${win.h}" rx="16" fill="none" class="o" stroke-width="4"/>
<text x="20" y="28" font-size="16" class="mb ln">your app</text>
<g transform="translate(${win.w - 44} 20)">${eyes(tl, { gap: 12, size: 5, blinks: [2.0, 5.4, 9.6, 14.1] })}<path d="M-6 8 Q0 13 6 8" class="s" stroke-width="3.5"/></g>
<text x="24" y="${ROW - 42}" font-size="23" letter-spacing="-0.4" class="h t">Split the bill</text>
${box(f1, 'bill', '90', 1.8)}${box(f2, 'people', '3', 2.9)}${button}
${answer('NaN each', color.bug, 4.3, 7.1)}
${answer('30.00 each', 'var(--text)', 8.3, until)}
<g transform="translate(${bugAt.x} ${bugAt.y})">${burst(tl, 6.6, { n: 8, reach: 46, size: 6, life: 0.45, colors: [color.memory, '#fff'] })}</g>
<g opacity="0" class="${pest}">${bug()}</g>
${flash}</g></g>`;

  // The pointer, with Claude's name on it: two boxes, the button, the bug, the button again.
  const P = (x, y) => ({ x: win.x + x, y: win.y + y });
  const off = P(win.w + (compact ? -40 : 70), win.h + 60);
  const stops = { f1: P(f1.x + 46, ROW + 22), f2: P(f2.x + 34, ROW + 22), btn: P(btn.x + 56, ROW + 28), bug: P(bugAt.x + 6, bugAt.y + 4) };
  const click = (t, p) => [[t, { ...p, s: 1 }, 'out'], [t + 0.08, { ...p, s: 0.82 }, 'out'], [t + 0.22, { ...p, s: 1 }, 'hold']];
  const moves = tl.anim([
    [0, { ...off, o: 0 }, 'hold'],
    [1.0, { ...off }, 'io'],
    [1.6, { ...stops.f1 }, 'hold'],
    [2.3, { ...stops.f1 }, 'io'],
    [2.7, { ...stops.f2 }, 'hold'],
    [3.4, { ...stops.f2 }, 'io'],
    [3.9, { ...stops.btn }, 'hold'],
    ...click(CLICKS[0], stops.btn),
    [6.0, { ...stops.btn }, 'io'],
    [6.4, { ...stops.bug }, 'hold'],
    ...click(6.6, stops.bug),
    [7.3, { ...stops.bug }, 'io'],
    [7.8, { ...stops.btn }, 'hold'],
    ...click(CLICKS[1], stops.btn),
    [11.2, { ...stops.btn }, 'in'],
    [11.9, { ...off }, 'hold'],
    [11.95, { ...off, o: 0 }, 'hold'],
  ]);
  const claude = `<g opacity="0" class="${moves}">${hand('claude', color.app, { left: compact })}</g>`;

  // What the tests say, and what the app says.
  const pills = [
    `<g transform="translate(${pill[0].join(' ')})"><g opacity="0" class="${tl.pop(0.7, until)}">${tick('tests pass')}</g></g>`,
    `<g transform="translate(${pill[1].join(' ')})"><g opacity="0" class="${tl.pop(4.9, 8.5)}">${tick('app works', { fill: color.bug, cross: true })}</g></g>`,
    `<g transform="translate(${pill[1].join(' ')})"><g opacity="0" class="${tl.pop(8.5, until)}">${tick('app works')}</g></g>`,
  ].join('');

  // The pull request: "Tried:" stays empty until the app has really worked.
  const lineH = pr.size * 1.7;
  const shotTop = pr.y + 34 + 20 + 2 * lineH + 4;
  const home = { x: pr.x + 20 + 48, y: shotTop + 30 };
  const from = { x: win.x + win.w / 2, y: win.y + win.h / 2 + 20 };
  const shot = `<g opacity="0" class="${tl.anim([[0, { ...from, s: 0, o: 0 }, 'hold'], [9.05, { ...from, s: 2.4, r: 0, o: 1 }, 'io'], [9.9, { ...home, s: 1, r: -4, o: 1 }, 'hold'], [RESET, { ...home, s: 1, r: -4, o: 1 }], [until, { ...home, s: 1, r: -4, o: 0 }, 'hold']])}">
<rect x="-44" y="-26" width="96" height="60" rx="7" class="ln"/><rect x="-48" y="-30" width="96" height="60" rx="7" fill="#EDE2CD" class="o" stroke-width="3"/>
<path d="M-46 -18 h92 v-6 a5 5 0 0 0 -5 -5 h-82 a5 5 0 0 0 -5 5 z" fill="${color.app}"/><path d="M-48 -17 h96" stroke="var(--line)" stroke-width="3"/>
<rect x="-38" y="-9" width="30" height="9" rx="3" fill="#F7EFE0" stroke="#1B1A20" stroke-width="2"/><rect x="-3" y="-9" width="22" height="9" rx="3" fill="#F7EFE0" stroke="#1B1A20" stroke-width="2"/><rect x="25" y="-9" width="16" height="9" rx="3" fill="${color.accent}"/>
<text x="-38" y="20" font-size="14" class="h" fill="#1B1A20">30.00 each</text></g>`;
  const request = terminal(tl, {
    x: pr.x,
    y: pr.y,
    w: pr.w,
    h: pr.h,
    size: pr.size,
    title: 'pull request 7',
    rows: { whoWidth: 7 },
    scenes: [
      {
        lines: [
          { who: 'Kind:', tone: 'docs', text: 'feature', at: 0.9, takes: 0.4 },
          { who: 'Tried:', tone: 'docs', text: '' },
          { row: 1, indent: 7, text: 'split 90 by 3. saw 30.00 each.', at: 10.1, takes: 1.4 },
        ],
      },
    ],
  });
  const caption = `<text x="${home.x + 66}" y="${home.y + 6}" font-size="${pr.size}" fill="#8D8371" opacity="0" class="m ${tl.show(9.9, until)}">the screenshot</text>`;
  const ready = `<g transform="translate(${pr.x + pr.w - 216} ${pr.y + pr.h - 18})"><g opacity="0" class="${tl.pop(12.0, until)}">${tick('ready for review')}</g></g>`;

  const title = compact
    ? `${heading({ eyebrow: 'CLAUDE TRIES IT FIRST', title: 'Tests pass. Then', size: 41, x: 36, y: 46 })}<text x="33" y="130" font-size="41" letter-spacing="-0.82" class="h ac">Claude tries it.</text>`
    : heading({ eyebrow: 'CLAUDE TRIES IT FIRST', title: 'Tests pass. Then Claude tries it.', size: 50, y: 52 });
  const body = [title, app, pills, request, caption, shot, ready, claude].join('\n');
  return frame({
    ...(compact ? { w: 420, h: 700 } : {}),
    label:
      'Claude tries it first. The tests pass. Claude opens the app anyway, a bill splitter: it types a bill of 90 and 3 people and presses Split. The app answers "NaN each", and a bug looks out. Claude removes the bug and presses Split again. The app answers "30.00 each". Claude takes a screenshot and writes into the pull request: Tried: split 90 by 3, saw 30.00 each. The pull request is ready for review.',
    css: tl.css(),
    body,
  });
}
