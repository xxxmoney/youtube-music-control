import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { build } from "esbuild";

const basePath = resolve(import.meta.dirname);
const sourcePath = join(basePath, "./src");
const generatedPath = join(basePath, "./generated");

const bundledScriptPath = join(generatedPath, "script.js");

// Bundle the source .ts files into single .js file
await build({
	entryPoints: [`${sourcePath}/index.ts`],
	bundle: true,
	format: "iife",
	outfile: bundledScriptPath,
});

// Read the bundled script and format it
const scriptContent = readFileSync(bundledScriptPath, "utf-8");
const formattedScriptContent = formatScriptContent(scriptContent);

// Save as the export syntax raw script in .ts file
const formattedScriptPath = join(generatedPath, "script.ts");
writeFileSync(formattedScriptPath, formattedScriptContent);

// Remove the bundled .js file
rmSync(bundledScriptPath);

function formatScriptContent(content) {
	const formatted = JSON.stringify(content); // To escape special characters

	return `export const script = \`${formatted} true;\`;`; // Append true in script at end to prevent Android shenanigans
}
