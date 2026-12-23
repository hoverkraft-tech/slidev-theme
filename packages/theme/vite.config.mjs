import { fileURLToPath } from "node:url";

const themeConfig = fileURLToPath(import.meta.url);

export default {
	// Prebundle the CommonJS dependencies of Mermaid's unbundled entry in dev.
	optimizeDeps: { include: ["mermaid"] },
	resolve: {
		// Use the package entry so Mermaid imports the installed DOMPurify.
		alias: { "mermaid/dist/mermaid.esm.mjs": "mermaid" },
	},
	plugins: [
		{
			name: "hoverkraft:monaco-dompurify",
			enforce: "pre",
			resolveId(source, importer) {
				if (
					source === "./dompurify/dompurify.js" &&
					importer?.includes("/monaco-editor/esm/")
				) {
					// Monaco clears all hooks after sanitizing. Keep Mermaid's hooks separate.
					return this.resolve("dompurify?monaco", themeConfig);
				}
			},
		},
	],
};
