// Boost X 11 Des entry validator.
//
// Reads POSTS.json from MAKEFUN_BOT_DIR (fallback: the directory containing
// this file), validates the listed X post URLs, and copies POSTS.json into
// MAKEFUN_OUTPUT_DIR (fallback: an "output" directory next to this file).
// The copy is byte-for-byte, so identical input always produces identical
// output. Standard library only, no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_POSTS = 4;
const ALLOWED_HOSTS = new Set([
  "x.com",
  "www.x.com",
  "twitter.com",
  "www.twitter.com",
]);

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Extract the numeric post ID from an X/Twitter status URL, or return null
// when the URL is malformed. Accepts both the named form
// https://x.com/<user>/status/<id> and the anonymous form
// https://x.com/i/web/status/<id>.
function parsePostUrl(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return null;
  }
  if (!ALLOWED_HOSTS.has(url.hostname.toLowerCase())) {
    return null;
  }
  if (url.username !== "" || url.password !== "") {
    return null;
  }
  const parts = url.pathname.split("/").filter((part) => part.length > 0);
  let username = null;
  let postId = null;
  if (parts.length === 3 && parts[1] === "status") {
    username = parts[0];
    postId = parts[2];
  } else if (
    parts.length === 4 &&
    parts[0] === "i" &&
    parts[1] === "web" &&
    parts[2] === "status"
  ) {
    postId = parts[3];
  } else {
    return null;
  }
  if (!/^[0-9]{1,25}$/.test(postId)) {
    return null;
  }
  if (username !== null && !/^[A-Za-z0-9_]{1,15}$/.test(username)) {
    return null;
  }
  return { username, postId };
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const botDir = process.env.MAKEFUN_BOT_DIR
    ? resolve(process.env.MAKEFUN_BOT_DIR)
    : here;
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : join(here, "output");

  const inputPath = join(botDir, "POSTS.json");
  let raw;
  try {
    raw = readFileSync(inputPath);
  } catch {
    fail(`could not read POSTS.json from ${botDir}`);
  }

  let data;
  try {
    data = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }
  if (data === null || typeof data !== "object" || !Array.isArray(data.posts)) {
    fail('POSTS.json must be an object shaped like {"posts": [...]}');
  }

  const posts = data.posts;
  if (posts.length > MAX_POSTS) {
    fail(`at most ${MAX_POSTS} posts are allowed, got ${posts.length}`);
  }

  const seenIds = new Set();
  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail("every entry in posts must be a URL string");
    }
    const parsed = parsePostUrl(entry.trim());
    if (parsed === null) {
      fail(`malformed X post URL: ${entry}`);
    }
    if (parsed.username !== null && parsed.username.toLowerCase() === "makefunai") {
      fail(`posts by @makefunai are not allowed: ${entry}`);
    }
    if (seenIds.has(parsed.postId)) {
      fail(`duplicate post ID ${parsed.postId}: ${entry}`);
    }
    seenIds.add(parsed.postId);
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
  console.log(`ok: validated ${posts.length} post(s), copied POSTS.json to ${outputDir}`);
}

main();
