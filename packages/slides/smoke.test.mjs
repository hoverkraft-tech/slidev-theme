import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { typstCodeblockTransformer } from "@slidev/addon-typst";

const deck = fs.readFileSync(new URL("./example.md", import.meta.url), "utf8");
const globalTop = fs.readFileSync(
	new URL("./global-top.vue", import.meta.url),
	"utf8",
);
const pkg = JSON.parse(
	fs.readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);
const themePkg = JSON.parse(
	fs.readFileSync(new URL("../theme/package.json", import.meta.url), "utf8"),
);

test("example deck uses the workspace theme package", () => {
	assert.match(deck, /theme:\s*["']@hoverkraft\/slidev-theme["']/);
	assert.equal(pkg.dependencies["@hoverkraft/slidev-theme"], "file:../theme");
});

test("example deck does not override theme-owned fonts", () => {
	assert.doesNotMatch(deck, /^fonts:/m);
	assert.equal(themePkg.slidev.defaults.fonts.sans, "Inter");
	assert.equal(themePkg.slidev.defaults.fonts.serif, "Inter");
	assert.equal(themePkg.slidev.defaults.fonts.mono, "Roboto Mono");
});

test("example deck relies on the theme for addons", () => {
	assert.doesNotMatch(deck, /^addons:/m);
	const addons = [...themePkg.slidev.defaults.addons, "@slidev/addon-typst"];
	for (const addon of addons) {
		assert.equal(pkg.dependencies[addon], undefined);
		assert.equal(pkg.devDependencies[addon], undefined);
	}
});

test("example deck showcases Slidev capabilities", () => {
	assert.match(deck, /<v-clicks>/);
	assert.match(deck, /```ts \{all\|1-5\|7-8\|10-16\|all\}/);
	assert.match(deck, /zoom:\s*0\.92/);
});

test("the Typst example renders both its caption and equation", async () => {
	const block = deck.match(/^```typst\r?\n([\s\S]*?)^```/m);
	assert.ok(block, "Missing Typst example");
	const html = await typstCodeblockTransformer({
		info: "typst",
		code: block[1],
		options: { roots: [], data: { config: {} } },
	});
	assert.match(html, /Hoverkraft/);
	assert.match(html, /<(svg|math)\b/);
});

test("example deck showcases the Hoverkraft logo components", () => {
	assert.match(deck, /<HoverkraftIcon\b/);
	assert.match(deck, /<HoverkraftLogo\b/);
	assert.match(deck, /<HoverkraftFooter\b/);
});

test("global overlay uses Slidev nav context", () => {
	assert.match(globalTop, /\$nav\.currentPage/);
	assert.match(globalTop, /\$nav\.total/);
});

test("example deck documents the Hoverkraft brand tokens", () => {
	assert.match(deck, /#0073cc/i);
	assert.match(deck, /#cc4400/i);
	assert.match(deck, /Roboto Mono/);
});
