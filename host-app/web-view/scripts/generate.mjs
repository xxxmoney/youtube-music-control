// TODO: use esbuild here - pros: can use ts, importing from project, etc

import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { basename, join, resolve } from "node:path";

const basePath = resolve(import.meta.dirname);
const scriptsPath = join(basePath, "./src");
const generatedPath = join(basePath, "./generated");

if (!existsSync(generatedPath)) {
	mkdirSync(generatedPath);
}

const files = readdirSync(scriptsPath).filter((file) => file.endsWith(".js"));

for (const file of files) {
	const fileName = basename(file, ".js");

	const inputPath = join(scriptsPath, `${fileName}.js`);
	const outputPath = join(generatedPath, `${fileName}.ts`);

	const content = readFileSync(inputPath).toString("utf-8");
	const formattedContent = formatContent(content);
	writeFileSync(outputPath, formattedContent);
}

function formatContent(content) {
	return `export const script = \`${content.replaceAll("`", "\\`").replaceAll("$", "\\$")} true;\``;
}
