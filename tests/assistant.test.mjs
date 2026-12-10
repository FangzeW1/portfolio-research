import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const docs = join(process.cwd(), "docs");
const pages = readdirSync(docs).filter(name => name.endsWith(".html"));
const launcher = readFileSync(join(docs, "portfolio-assistant.js"), "utf8");
const css = readFileSync(join(docs, "portfolio-assistant.css"), "utf8");

test("All portfolio pages include the opt-in assistant except the dedicated RAG page", () => {
  for (const name of pages) {
    const html = readFileSync(join(docs, name), "utf8");
    if (name === "rag-chatbot.html") {
      assert.doesNotMatch(html, /<script\s+src="portfolio-assistant\.js/);
      assert.match(html, /sandbox="allow-scripts allow-same-origin allow-forms allow-popups/);
    } else {
      assert.equal((html.match(/<script\s+src="portfolio-assistant\.js/g) || []).length, 1, name);
      assert.equal((html.match(/<link\s+rel="stylesheet"\s+href="portfolio-assistant\.css/g) || []).length, 1, name);
    }
  }
});

test("Launcher is lazy, opt-in, and never automatically navigates visitors", () => {
  assert.match(launcher, /launcher\.addEventListener\("click"/);
  assert.match(launcher, /panel\.hidden = true/);
  assert.match(launcher, /function ensureFrame\(/);
  assert.match(launcher, /iframe\.src = CHAT_URL/);
  assert.match(launcher, /sessionStorage\.getItem\(OPEN_KEY\)/);
  assert.doesNotMatch(launcher, /location\.(?:href|assign|replace)\s*[=(]/);
});

test("Mobile assistant is bounded to the viewport", () => {
  assert.match(css, /@media\(max-width:600px\)/);
  assert.match(css, /100dvh/);
  assert.match(css, /\.portfolio-assistant-panel\[hidden\]/);
});

test("Dedicated RAG frame validates sender before handling resize or clear reset", () => {
  const page = readFileSync(join(docs, "rag-chatbot.html"), "utf8");
  assert.match(page, /event\.origin !== expectedOrigin \|\| event\.source !== frame\.contentWindow/);
  assert.match(page, /data\.type === "portfolio-rag-reset-scroll"/);
  assert.match(page, /scrollIntoView\(\{ block: "start", behavior: "instant" \}\)/);
  assert.match(page, /Number\.isSafeInteger\(data\.height\)/);
  assert.match(page, /frame\.style\.height = data\.height \+ "px"/);
});
