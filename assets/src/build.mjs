#!/usr/bin/env node
// Draws the README banners. No packages to install: `node assets/src/build.mjs`.
// Each banner also comes in a narrow version that the README shows on phones.
import { write } from './lib.mjs';
import { hero } from './hero.mjs';
import { twice } from './twice.mjs';
import { merge } from './merge.mjs';
import { box } from './box.mjs';
import { credits } from './credits.mjs';

const banners = {
  hero,
  'hero-phone': () => hero({ compact: true }),
  merge,
  'merge-phone': () => merge({ compact: true }),
  twice,
  'twice-phone': () => twice({ compact: true }),
  box,
  'box-phone': () => box({ compact: true }),
  credits,
  'credits-phone': () => credits({ compact: true }),
};
const only = process.argv[2];
for (const [name, draw] of Object.entries(banners)) if (!only || only === name) console.log(write(`${name}.svg`, draw()));
