// Quick start: the three things you type, and the kit arriving brick by brick.
import { brick, bubble, color, frame, heading, landing, steps, terminal, timeline } from './lib.mjs';

// `compact` is the narrow version for phones: the stack without the terminal, since the commands are in the README under it.
export function quickstart({ compact = false } = {}) {
  const T = 20;
  const tl = timeline(T);
  const CX = compact ? 260 : 978;
  const GROUND = compact ? 452 : 374;
  const BH = 52;
  const out = [[T - 0.6, { o: 1 }], [T - 0.2, { o: 0 }, 'hold']];
  const drop = (level, t, inner) => `<g transform="translate(${CX} ${GROUND - level * BH})"><g class="${tl.anim([...landing(t), ...out.map(([s, p, e]) => [s, { ...p, y: 0 }, e])])}">${inner}</g></g>`;
  const b = (fill, label, mouth, blinks) => brick(tl, { w: 290, h: BH, fill, label, mouth, blinks });

  const stack = [
    drop(0, 3.0, b(color.rules, 'CLAUDE.md', 'flat', [6.1, 12.4])),
    drop(1, 3.45, b(color.memory, 'docs/', 'smile', [7.3, 14.1])),
    drop(2, 3.9, b(color.checks, 'harness/', 'flat', [5.2, 11.5, 16.0])),
  ].join('');

  // The place your product will go, waiting for the one yes.
  const top = GROUND - 3 * BH;
  const pulse = tl.anim([[0, { o: 0.45 }, 'io'], [0.7, { o: 1 }, 'io'], [1.4, { o: 0.45 }]], { T: 1.4 });
  const slot = `<g opacity="0" class="${tl.show(12.5, T - 0.3)}"><g class="${pulse}">
<rect x="${CX - 145}" y="${top - BH}" width="290" height="${BH}" rx="15" fill="none" stroke="${color.app}" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round"/>
<text x="${CX}" y="${top - BH / 2 + 8}" font-size="22" text-anchor="middle" class="mb" fill="${color.app}">your app</text></g></g>`;
  const ask = `<g transform="translate(${CX + 112} ${top - BH - 6})"><g opacity="0" class="${tl.pop(13.2, T - 0.4)}">${bubble('yes?')}</g></g>`;

  const term = terminal(tl, {
    x: 56,
    y: 142,
    w: 716,
    h: 242,
    size: 13,
    title: 'terminal',
    rows: { whoWidth: 2 },
    scenes: [
      {
        from: 0,
        to: T - 0.3,
        lines: [
          { who: '$', tone: 'you', text: 'gh repo create my-app --template irakli941/istack --private --clone', at: 0.6, takes: 2.0 },
          { indent: 2, text: 'my-app: created, private, cloned.', color: 'check', at: 2.9, typed: false },
          { who: '$', tone: 'you', text: 'curl -fsSL https://raw.githubusercontent.com/irakli941/istack-cli/main/install.sh | sh', at: 4.6, takes: 1.3 },
          { who: '$', tone: 'you', text: 'claude plugin install pstack --marketplace michael-denyer/pstack-claude', at: 6.1, takes: 1.2 },
          { indent: 2, text: 'istack and pstack: installed.', color: 'check', at: 7.5, typed: false },
          { who: '$', tone: 'you', text: 'cd my-app && claude', at: 8.2 },
          { who: '>', tone: 'claude', text: 'Set up this project. It is called my-app and it ...', at: 9.8, takes: 2.0 },
          { indent: 2, text: 'one page of scope written. waiting for your yes.', color: 'claude', at: 12.2, typed: false },
        ],
      },
    ],
  });

  const body = [
    heading({ eyebrow: 'QUICK START', title: 'Three steps. One yes.', size: compact ? 40 : 50, x: compact ? 36 : undefined, y: compact ? 46 : 52 }),
    steps(tl, { x: compact ? 36 : 786, y: compact ? 122 : 52, names: ['COPY', 'INSTALL', 'ASK'], times: [0.4, 4.5, 8.1], end: T - 2.2 }),
    compact ? '' : term,
    `<path d="M${CX - 190} ${GROUND + 2} H${CX + 190}" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/>`,
    stack,
    slot,
    ask,
  ].join('\n');
  return frame({
    ...(compact ? { w: 520, h: 482 } : {}),
    label:
      'Quick start in three steps. One: gh repo create my-app --template irakli941/istack --private --clone. Two: install the istack checker and the pstack plugin. Three: cd my-app, start claude and tell it to set up the project. The three bricks of the kit drop into place, and a dashed space for your app waits on top for your yes.',
    css: tl.css(),
    body,
  });
}
