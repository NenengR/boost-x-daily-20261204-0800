// Entry program for make.fun bounty boost-x-daily-20261204-0800 (Node 22, standard library only).
//
// It reads POSTS.json from the repository root, checks it holds a list of 1 to 4
// X post addresses, and copies it byte for byte to /output/POSTS.json, then exits 0.
// The entry itself is the four quoted posts on X: each quotes a different
// @makefunai post from the pool at or above floor 2127815299768492175, in its own
// words, carrying make.fun and @makefunai plus one play code of this bounty.
// The house reads POSTS.json from the repository and the posts' counts from X;
// nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The four quoted posts, each tied to a different @makefunai pool post:
//   2128766456577851540 quotes 2128745973161902250 (Nick Baumeyer, 20-0 NFL game)
//   2128766755774341218 quotes 2128683009801175095 (ResalePal photo pricing app)
//   2128767217068286355 quotes 2128616750208221626 (Arnold Huamanchauca trading dashboard)
//   2128767440226033945 quotes 2128576452794986530 (Ken Law, Harpagia idle RPG)
// All four pool posts sit at or above floor 2127815299768492175, and all four
// were liked from @mulan2009 before this entry was submitted.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(sourcePath, 'utf8');

let parsed;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold an object with a "posts" array.');
  process.exit(1);
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error(`POSTS.json must list 1 to 4 posts, found ${parsed.posts.length}.`);
  process.exit(1);
}
for (const url of parsed.posts) {
  if (typeof url !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(url)) {
    console.error(`Not an X post address: ${String(url)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw, 'utf8');
console.log(`Copied ${parsed.posts.length} post addresses to ${join(OUTPUT_DIR, 'POSTS.json')}.`);
