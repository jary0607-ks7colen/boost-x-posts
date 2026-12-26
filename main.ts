// Boost X entry: hand POSTS.json to the grader unchanged.
// The entry itself is the four quote posts listed in POSTS.json;
// this program only copies that list into the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than hand in a malformed list: 1-4 post URLs.
const parsed = JSON.parse(readFileSync(join(sourceDir, "POSTS.json"), "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
for (const post of parsed.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post URL: ${post}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log(`boost-x-posts: copied ${parsed.posts.length} post URLs to output`);
