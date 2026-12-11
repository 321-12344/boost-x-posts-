// Boost make.fun's newest posts on X: copies POSTS.json to /output and writes
// /output/posts.counts.json. Node standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
const posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')).posts;
writeFileSync(join(OUTPUT_DIR, 'posts.counts.json'), JSON.stringify({ posts, count: posts.length }) + '\n');
