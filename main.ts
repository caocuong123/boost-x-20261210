// Entry program for the make.fun "Boost X Daily" bounty
// (boost-x-daily-20261210-2000).
//
// The entry itself is a quote post on X; this program simply validates
// POSTS.json, which names the post, and copies it into the output
// directory where the grader reads it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

function fail(message: string): never {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
} catch {
  fail(`cannot read POSTS.json in ${botDir}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must contain a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 posts, found ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    fail(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw!);
console.log(`copied POSTS.json with ${posts.length} post(s) to the output directory`);
