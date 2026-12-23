// Shared parts for the README banners: the palette, the fonts, a timeline that turns
// "at second 6.6 be here" into CSS keyframes, and the cast (bricks, the bug, the terminal).
// GitHub shows an SVG through <img>, where scripts never run, so everything moves by CSS alone.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const font = (file) => fs.readFileSync(path.join(here, 'fonts', file)).toString('base64');

export const W = 1200;
export const H = 420;
export const MONO = 0.6; // JetBrains Mono: every glyph is 0.6 em wide, which the typing relies on

export const color = {
  rules: '#5B9BFF',
  memory: '#FFC93C',
  checks: '#35D58A',
  app: '#FF8552',
  bug: '#FF4D5E',
  accent: '#F0441E',
};

const f = (v) => +(+v).toFixed(2);
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const eases = {
  linear: 'linear',
  out: 'cubic-bezier(.16,.84,.3,1)',
  in: 'cubic-bezier(.6,0,.9,.4)',
  io: 'cubic-bezier(.6,0,.3,1)',
  back: 'cubic-bezier(.3,1.6,.5,1)',
  hold: 'steps(1,end)',
};

// One loop of `T` seconds. anim() takes frames of [second, props, ease] and returns a class name.
// props: x, y (px), r (deg), s / sx / sy (scale), o (opacity). The ease runs from its frame to the next.
export function timeline(T) {
  const rules = [];
  let n = 0;
  function anim(frames, { T: own = T } = {}) {
    const name = `a${n++}`;
    const used = new Set(frames.flatMap(([, p]) => Object.keys(p)));
    const moves = ['x', 'y', 'r', 's', 'sx', 'sy'].some((k) => used.has(k));
    const css = ([t, p, ease = 'linear']) => {
      const out = [];
      if (moves) {
        const sx = p.sx ?? p.s ?? 1;
        const sy = p.sy ?? p.s ?? 1;
        out.push(`transform:translate(${f(p.x ?? 0)}px,${f(p.y ?? 0)}px) rotate(${f(p.r ?? 0)}deg) scale(${f(sx)},${f(sy)})`);
      }
      if (used.has('o')) out.push(`opacity:${f(p.o ?? 1)}`);
      out.push(`animation-timing-function:${eases[ease] ?? ease}`);
      return `${f((t / own) * 100)}%{${out.join(';')}}`;
    };
    const all = [...frames];
    if (all[0][0] > 0) all.unshift([0, all[0][1], 'hold']);
    if (all.at(-1)[0] < own) all.push([own, all.at(-1)[1]]);
    rules.push(`.${name}{animation:${name} ${own}s linear infinite}@keyframes ${name}{${all.map(css).join('')}}`);
    return name;
  }
  // Seen only from `from` to `to`, with a short fade at each end.
  const show = (from, to, fade = 0.25) =>
    anim([[0, { o: 0 }, 'hold'], [from, { o: 0 }], [from + fade, { o: 1 }, 'hold'], [to - fade, { o: 1 }], [to, { o: 0 }, 'hold']]);
  // Grows from nothing with a little overshoot at `at`, gone again at `until`.
  const pop = (at, until) =>
    anim([[0, { s: 0, o: 0 }, 'hold'], [at, { s: 0, o: 1 }, 'back'], [at + 0.35, { s: 1, o: 1 }, 'hold'], [until - 0.3, { s: 1, o: 1 }], [until, { s: 1, o: 0 }, 'hold']]);
  return { anim, show, pop, css: () => rules.join('\n') };
}

// The frame every banner shares: paper, dotted grid, fonts, and a dark palette for dark screens.
// `w` and `h` change only for the narrow versions made for phones.
export function frame({ label, body, css, w = W, h = H }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
<title>${esc(label)}</title>
<defs>
<style>
@font-face{font-family:'R8';src:url(data:font/woff;base64,${font('rubik-800.woff')}) format('woff')}
@font-face{font-family:'R5';src:url(data:font/woff;base64,${font('rubik-500.woff')}) format('woff')}
@font-face{font-family:'M5';src:url(data:font/woff;base64,${font('jbm-500.woff')}) format('woff')}
@font-face{font-family:'M7';src:url(data:font/woff;base64,${font('jbm-700.woff')}) format('woff')}
svg{--paper:#F7EFE0;--dot:#E2D5BD;--text:#1B1A20;--mute:#8D8371;--line:#1B1A20;--panel:#1B1A20;--edge:#1B1A20;--chip:#EDE2CD}
@media (prefers-color-scheme:dark){svg{--paper:#16181F;--dot:#272B36;--text:#F7EFE0;--mute:#8A90A2;--line:#08090C;--panel:#0B0C10;--edge:#2C313D;--chip:#20232C}}
text{font-variant-ligatures:none;font-feature-settings:'liga' 0,'calt' 0}
.h{font-family:'R8',system-ui,sans-serif}.b{font-family:'R5',system-ui,sans-serif}
.m{font-family:'M5',ui-monospace,Menlo,monospace}.mb{font-family:'M7',ui-monospace,Menlo,monospace}
text{white-space:pre}
.t{fill:var(--text)}.mu{fill:var(--mute)}.ac{fill:${color.accent}}.ln{fill:var(--line)}.cr{fill:#F7EFE0}
.o{stroke:var(--line);stroke-width:5;stroke-linejoin:round;stroke-linecap:round}
.s{stroke:var(--line);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;fill:none}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.6" fill="var(--dot)"/></pattern>
<clipPath id="card"><rect width="${w}" height="${h}" rx="22"/></clipPath>
</defs>
<g clip-path="url(#card)">
<rect width="${w}" height="${h}" fill="var(--paper)"/>
<rect width="${w}" height="${h}" fill="url(#dots)"/>
${body}
</g>
<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="21" fill="none" stroke="var(--edge)" stroke-width="3"/>
</svg>
`;
}

// Eyes that blink at the given seconds, drawn around their own centre. With `asleep` they stay
// shut until that second.
export function eyes(tl, { gap = 17, blinks = [], size = 6.5, asleep } = {}) {
  const frames = asleep ? [[0, { sy: 0.12 }, 'hold'], [asleep, { sy: 0.12 }, 'out'], [asleep + 0.15, { sy: 1 }, 'hold']] : [[0, { sy: 1 }, 'hold']];
  for (const t of [...blinks].sort((a, b) => a - b)) frames.push([t, { sy: 1 }], [t + 0.07, { sy: 0.1 }], [t + 0.16, { sy: 1 }, 'hold']);
  const cls = blinks.length || asleep ? ` class="${tl.anim(frames)}"` : '';
  const eye = (x) => `<circle cx="${x}" r="${size}" class="ln"/><circle cx="${x + 2.2}" cy="-2.2" r="${f(size / 3)}" fill="#fff"/>`;
  return `<g${cls}>${eye(-gap)}${eye(gap)}</g>`;
}

// A brick with a name and a face. Its origin is the middle of its bottom edge, so it can
// squash and stretch against whatever it stands on.
export function brick(tl, { w = 320, h = 60, fill, label, blinks = [], mouth = 'smile', extra = '', faceX, labelSize = 23, asleep } = {}) {
  const x = -w / 2;
  const fx = faceX ?? w / 2 - 62;
  const mouths = {
    smile: '<path d="M-7 9 Q0 15 7 9" class="s"/>',
    flat: '<path d="M-7 11 H7" class="s"/>',
    open: '<ellipse cy="11" rx="5" ry="4.5" class="ln"/>',
  };
  return `<rect x="${x + 7}" y="${-h + 7}" width="${w}" height="${h}" rx="15" class="ln"/>
<rect x="${x}" y="${-h}" width="${w}" height="${h}" rx="15" fill="${fill}" class="o"/>
<rect x="${x + 14}" y="${-h + 9}" width="${w - 28}" height="7" rx="3.5" fill="#fff" opacity=".38"/>
<text x="${x + 24}" y="${f(-h / 2 + labelSize * 0.38)}" font-size="${labelSize}" class="mb ln">${esc(label)}</text>
<g transform="translate(${fx} ${-h / 2 - 2})">${eyes(tl, { blinks, asleep })}${mouths[mouth]}${extra}</g>`;
}

// Frames for something that drops from above and lands at `t` with a squash.
export const landing = (t, { from = -460, fall = 0.42 } = {}) => [
  // A landing in the first moments starts its fall at 0: a keyframe before 0 is dropped by browsers.
  ...(t > fall ? [[0, { y: from, o: 0 }, 'hold'], [t - fall, { y: from, o: 1 }, 'in']] : [[0, { y: from, o: 1 }, 'in']]),
  [t, { y: 0, sx: 1, sy: 1, o: 1 }, 'out'],
  [t + 0.09, { y: 0, sx: 1.07, sy: 0.84, o: 1 }, 'out'],
  [t + 0.25, { y: 0, sx: 0.97, sy: 1.07, o: 1 }, 'io'],
  [t + 0.4, { y: 0, sx: 1, sy: 1, o: 1 }, 'hold'],
];

// A small pill with a tick, for "this check passed".
export function tick(label, { fill = color.checks, w, cross = false } = {}) {
  const width = w ?? 44 + label.length * 15 * MONO + 14;
  return `<rect x="4" y="4" width="${f(width)}" height="34" rx="17" class="ln"/>
<rect width="${f(width)}" height="34" rx="17" fill="${fill}" class="o" stroke-width="4"/>
<path d="${cross ? 'M15 10 l14 14 M29 10 l-14 14' : 'M14 18 l6 6 l11 -12'}" class="s"/>
<text x="40" y="23" font-size="15" class="mb ln">${esc(label)}</text>`;
}

// The bug. Round, red, and not as sorry as it should be. Origin at its centre.
export function bug() {
  const leg = (x, d) => `<path d="M${x} 8 l${d} 12" class="s"/>`;
  return `<path d="M-9 -15 q-6 -12 -14 -12 M9 -15 q6 -12 14 -12" class="s"/>
${leg(-14, -7)}${leg(0, 0)}${leg(14, 7)}
<ellipse cx="4" cy="5" rx="24" ry="19" class="ln"/>
<ellipse rx="24" ry="19" fill="${color.bug}" class="o" stroke-width="4"/>
<path d="M0 -19 V19" class="s" stroke-width="3"/>
<circle cx="-12" cy="6" r="4" class="ln"/><circle cx="12" cy="7" r="4" class="ln"/>
<circle cx="-8" cy="-7" r="5.5" fill="#fff" class="o" stroke-width="3"/><circle cx="8" cy="-7" r="5.5" fill="#fff" class="o" stroke-width="3"/>
<circle cx="-7" cy="-6.5" r="2.2" class="ln"/><circle cx="9" cy="-6.5" r="2.2" class="ln"/>`;
}

// The mouse pointer Claude uses when it tries the app. Its tip is at the origin.
export function pointer() {
  return `<path d="M3 5 V33 L10 26 L15 38 L21 35 L16 24 H26 Z" class="ln"/>
<path d="M0 0 V28 L7 21 L12 33 L18 30 L13 19 H23 Z" fill="#fff" class="o" stroke-width="3.5"/>`;
}

// The pointer with a name on it, for a picture where more than one hand is at work. `left` puts
// the name on the other side, for a pointer that works near the right edge.
export function hand(name, fill, { left = false } = {}) {
  const w = name.length * 8 + 18;
  const x = left ? -w - 4 : 21;
  return `${pointer()}<rect x="${x + 3}" y="30" width="${w}" height="24" rx="7" class="ln"/><rect x="${x}" y="27" width="${w}" height="24" rx="7" fill="${fill}" class="o" stroke-width="3"/>
<text x="${x + w / 2}" y="44" font-size="12.5" text-anchor="middle" class="mb ln">${esc(name)}</text>`;
}

// Speech bubble with its tail at the origin, pointing down and to the right.
export function bubble(text, { size = 24 } = {}) {
  const w = text.length * size * 0.62 + 34;
  return `<path d="M${-w + 18} -62 h${w - 12} a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-14 l-6 16 l-12 -16 h${-(w - 44)} a12 12 0 0 1 -12 -12 v-22 a12 12 0 0 1 12 -12 z" fill="#fff" class="o" stroke-width="4"/>
<text x="${-w / 2 + 12}" y="-30" font-size="${size}" text-anchor="middle" class="h ln">${esc(text)}</text>`;
}

// A dark panel that types lines one after another. `scenes` is a list of
// { from, to, lines: [{ who, tone, text, at, takes }] }; each scene replaces the one before.
export function terminal(tl, { x, y, w, h, scenes, size = 16, title, rows }) {
  const adv = size * MONO;
  const pad = 20;
  const top = title ? 34 : 0;
  const lineH = size * 1.7;
  const tones = { you: color.memory, claude: color.app, check: color.checks, bug: color.bug, docs: color.rules, dim: '#8D8371', plain: '#F7EFE0' };
  const id = `term${Math.round(x)}${Math.round(y)}`;
  let out = `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></clipPath>
<rect x="${x + 7}" y="${y + 7}" width="${w}" height="${h}" rx="14" class="ln"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="var(--panel)" stroke="var(--edge)" stroke-width="3"/>`;
  if (title) {
    out += `<path d="M${x} ${y + top} h${w}" stroke="#34323C" stroke-width="2"/>
<circle cx="${x + 22}" cy="${y + 17}" r="5.5" fill="${color.bug}"/><circle cx="${x + 40}" cy="${y + 17}" r="5.5" fill="${color.memory}"/><circle cx="${x + 58}" cy="${y + 17}" r="5.5" fill="${color.checks}"/>
<text x="${x + w / 2}" y="${y + 22}" font-size="13" text-anchor="middle" class="m" fill="#8D8371">${esc(title)}</text>`;
  }
  out += `<g clip-path="url(#${id})">`;
  for (const sc of scenes) {
    const gate = sc.from === undefined ? '' : ` class="${tl.anim([[0, { o: 0 }, 'hold'], [sc.from, { o: 1 }, 'hold'], [sc.to, { o: 0 }, 'hold']])}"`;
    out += `<g${gate}${sc.from > 0 ? ' opacity="0"' : ''}>`;
    sc.lines.forEach((ln, i) => {
      const row = ln.row ?? i;
      const by = y + top + pad + size * 0.8 + row * lineH;
      const whoW = ln.who ? (rows?.whoWidth ?? 8) * adv : 0;
      const tx = x + pad + whoW + (ln.indent ?? 0) * adv;
      const whoCls = ln.who && ln.at !== undefined && ln.at > (sc.from ?? 0) + 0.6 ? ` ${tl.anim([[0, { o: 0 }, 'hold'], [ln.at - 0.3, { o: 1 }, 'hold']])}` : '';
      if (ln.who) out += `<text x="${x + pad}" y="${f(by)}" font-size="${size}" class="mb${whoCls}" fill="${tones[ln.tone ?? ln.who] ?? ln.tone ?? tones.plain}">${esc(ln.who)}</text>`;
      out += `<text x="${f(tx)}" y="${f(by)}" font-size="${size}" xml:space="preserve" class="${ln.bold ? 'mb' : 'm'}" fill="${tones[ln.color] ?? '#F7EFE0'}">${esc(ln.text)}</text>`;
      if (ln.at === undefined) return;
      const n = ln.text.length;
      if (ln.typed === false) {
        const cover = [[0, { o: 1 }, 'hold'], [ln.at, { o: 0 }, 'hold']];
        out += `<rect x="${f(tx)}" y="${f(by - size)}" width="${f(n * adv + 4)}" height="${f(size * 1.4)}" fill="var(--panel)" opacity="0" class="${tl.anim(cover)}"/>`;
        return;
      }
      const end = ln.at + (ln.takes ?? n * 0.045);
      const slide = [[0, { x: 0 }, 'hold'], [ln.at, { x: 0 }, `steps(${n},end)`], [end, { x: n * adv }, 'hold']];
      out += `<rect x="${f(tx)}" y="${f(by - size)}" width="${f(n * adv + 4)}" height="${f(size * 1.4)}" fill="var(--panel)" class="${tl.anim(slide)}" transform="translate(${W} 0)"/>`;
      const blink = [[0, { x: 0, o: 0 }, 'hold'], [ln.at - 0.25, { x: 0, o: 1 }, 'hold'], [ln.at, { x: 0, o: 1 }, `steps(${n},end)`], [end, { x: n * adv, o: 1 }, 'hold'], [end + 0.35, { x: n * adv, o: 0 }, 'hold']];
      out += `<rect x="${f(tx)}" y="${f(by - size + 1)}" width="${f(adv)}" height="${f(size * 1.15)}" fill="${color.accent}" opacity="0" class="${tl.anim(blink)}"/>`;
    });
    out += '</g>';
  }
  return `${out}</g>`;
}

// The row of steps under the headline: each lights up while it is happening and stays dark after.
export function steps(tl, { x, y, names, times, end, w = 74, gap = 16 }) {
  let out = '';
  names.forEach((name, i) => {
    const cx = x + i * (w + gap);
    const from = times[i];
    const to = times[i + 1] ?? end;
    if (i) out += `<path d="M${cx - gap + 3} ${y + 15} h${gap - 6}" stroke="var(--mute)" stroke-width="3" stroke-linecap="round"/>`;
    const done = tl.anim([[0, { o: 0 }, 'hold'], [to, { o: 1 }, 'hold'], [end + 1.4, { o: 0 }, 'hold']]);
    const now = tl.anim([[0, { o: 0 }, 'hold'], [from, { o: 1 }, 'hold'], [to, { o: 0 }, 'hold']]);
    const label = (cls) => `<text x="${cx + w / 2}" y="${y + 20}" font-size="12.5" letter-spacing="2" text-anchor="middle" class="mb ${cls}">${name}</text>`;
    out += `<rect x="${cx}" y="${y}" width="${w}" height="30" rx="8" fill="var(--chip)" stroke="var(--mute)" stroke-width="2.5"/>${label('mu')}
<g class="${done}"><rect x="${cx}" y="${y}" width="${w}" height="30" rx="8" fill="${color.checks}" class="o" stroke-width="3"/>${label('ln')}</g>
<g class="${now}" opacity="0"><rect x="${cx}" y="${y}" width="${w}" height="30" rx="8" fill="${color.accent}" class="o" stroke-width="3"/>${label('cr')}</g>`;
  });
  return out;
}

// The words every banner opens with, top left.
export function heading({ eyebrow, title, size = 54, lines = [], x = 56, y = 58 }) {
  let out = `<text x="${x}" y="${y}" font-size="13" letter-spacing="3.2" class="mb ac">${esc(eyebrow)}</text>
<text x="${x - 3}" y="${y + size * 0.98}" font-size="${size}" letter-spacing="${f(-size * 0.02)}" class="h t">${esc(title)}</text>`;
  lines.forEach(([text, cls = 't'], i) => {
    out += `<text x="${x}" y="${f(y + size * 0.98 + 40 + i * 31)}" font-size="25" class="b ${cls}">${esc(text)}</text>`;
  });
  return out;
}

// Little bursts: dust when something lands, a star when something gets bonked.
export function burst(tl, at, { n = 7, reach = 46, colors = ['var(--text)'], size = 5, spread = 360, turn = 0, life = 0.6, square = false } = {}) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = ((turn + (spread / n) * i) * Math.PI) / 180;
    const far = i % 2 ? reach : reach * 0.7;
    const [dx, dy] = [Math.cos(a) * far, Math.sin(a) * far];
    const cls = tl.anim([[0, { o: 0 }, 'hold'], [at, { x: 0, y: 0, s: 0.4, o: 1 }, 'out'], [at + life * 0.6, { x: dx, y: dy, s: 1, o: 1 }, 'in'], [at + life, { x: dx * 1.08, y: dy + reach * 0.22, s: 0.7, o: 0 }, 'hold']]);
    out += square
      ? `<rect x="${-size}" y="${-size / 2}" width="${size * 2}" height="${size}" rx="2" transform="rotate(${i * 47})" fill="${colors[i % colors.length]}" opacity="0" class="${cls}"/>`
      : `<circle r="${size}" fill="${colors[i % colors.length]}" opacity="0" class="${cls}"/>`;
  }
  return out;
}

export function write(name, svg) {
  const file = path.join(here, '..', name);
  fs.writeFileSync(file, svg);
  return `${name} ${(svg.length / 1024).toFixed(0)} KB`;
}
