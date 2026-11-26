import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
const posts = parsed.posts;

const pattern = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
for (const post of posts) {
  if (!pattern.test(post)) {
    throw new Error(`bad post address: ${post}`);
  }
}

const summary = {
  competition: "makefun-x-reposts-02",
  count: posts.length,
  posts,
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(`recorded ${summary.count} posts`);
