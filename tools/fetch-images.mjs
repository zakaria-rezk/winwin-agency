#!/usr/bin/env node
/** Re-downloads the Pexels source photos used in src/assets/img/work/. */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const PHOTOS = {
  'work-01': 7480529, 'work-02': 7598007, 'work-03': 33839920, 'work-04': 7130552,
  'work-05': 30889270, 'work-06': 4466420, 'work-07': 38058993, 'work-08': 3109807,
  studio: 30008706,
};
const dir = 'src/assets/img/work';
fs.mkdirSync(dir, { recursive: true });
for (const [name, id] of Object.entries(PHOTOS)) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
  execFileSync('curl', ['-sL', '-o', `${dir}/${name}-source.jpg`, url]);
  console.log(`${name}: ${id} -> ${dir}/${name}-source.jpg`);
}
console.log('\nCrop to the ratio each slot uses, then export jpg + webp (see README).');
