#!/usr/bin/env node
// Draws the README banners. No packages to install: `node assets/src/build.mjs`.
import { write } from './lib.mjs';
import { hero } from './hero.mjs';
import { quickstart } from './quickstart.mjs';
import { twice } from './twice.mjs';
import { credits } from './credits.mjs';

const only = process.argv[2];
const banners = { hero, quickstart, twice, credits };
for (const [name, draw] of Object.entries(banners)) if (!only || only === name) console.log(write(`${name}.svg`, draw()));
