import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const pkg = JSON.parse(
	fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);
const layoutCss = fs.readFileSync(
	new URL("../styles/layout.css", import.meta.url),
	"utf8",
);
const styleEntrypoint = fs.readFileSync(
	new URL("../styles/index.js", import.meta.url),
	"utf8",
);

test("package exposes Slidev theme metadata", () => {
	assert.equal(pkg.name, "@hoverkraft/slidev-theme");
	assert.ok(pkg.keywords.includes("slidev-theme"));
	assert.ok(pkg.engines.slidev);
	assert.equal(pkg.peerDependencies["@slidev/cli"], pkg.engines.slidev);
	assert.equal(pkg.slidev.defaults.fonts.sans, "Inter");
	assert.equal(pkg.slidev.defaults.fonts.mono, "Roboto Mono");
});

test("theme supplies Typst and enables Rabbit by default", () => {
	assert.ok(pkg.slidev.defaults.addons.includes("slidev-addon-rabbit"));
	assert.ok(pkg.dependencies["@slidev/addon-typst"]);
	for (const addon of pkg.slidev.defaults.addons) {
		assert.ok(pkg.dependencies[addon], `Missing theme dependency: ${addon}`);
	}
});

test("theme css includes Hoverkraft brand tokens", () => {
	assert.match(layoutCss, /--hk-color-primary:\s*#0073cc/i);
	assert.match(layoutCss, /--hk-color-secondary:\s*#cc4400/i);
	assert.match(layoutCss, /font-family:\s*var\(--slidev-theme-font-family\)/i);
});

test("style entrypoint imports base and theme styles", () => {
	assert.match(styleEntrypoint, /@slidev\/client\/styles\/layouts-base.css/);
	assert.match(styleEntrypoint, /\.\/layout.css/);
});

test("package ships the Hoverkraft logo components", () => {
	assert.ok(pkg.files.includes("components"));

	for (const component of ["HoverkraftIcon", "HoverkraftLogo"]) {
		const source = fs.readFileSync(
			new URL(`../components/${component}.vue`, import.meta.url),
			"utf8",
		);
		assert.match(
			source,
			/<svg[\s\S]*<\/svg>/,
			`${component} should inline an SVG`,
		);
		assert.match(
			source,
			/aria-label/,
			`${component} should expose an accessible label`,
		);
	}
});

test("package ships the Hoverkraft footer component", () => {
	const source = fs.readFileSync(
		new URL("../components/HoverkraftFooter.vue", import.meta.url),
		"utf8",
	);

	assert.match(source, /<HoverkraftLogo\b/);
	assert.match(source, /hk-footer-signature/);
});
