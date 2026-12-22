
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, basename, resolve } from "node:path";

const basePath = resolve(import.meta.dirname);
const scriptsPath = join(basePath, "./scripts");
const generatedPath = join(basePath, "./generated");

if (!existsSync(generatedPath)) {
    mkdirSync(generatedPath);
}

const files = readdirSync(scriptsPath)
    .filter(file => file.endsWith(".js"));

for (const file of files) {
    const fileName = basename(file, ".js");

    const inputPath = join(scriptsPath, `${fileName}.js`);
    const outputPath = join(generatedPath, `${fileName}.ts`);

    const content = readFileSync(inputPath).toString("utf-8");
    const formattedContent = formatContent(content);
    writeFileSync(outputPath, formattedContent);
}

function formatContent(content: string) {
    const formatted = content
        .replaceAll("\r", "")
        .replaceAll("\n", "")
        .replaceAll("\t", "");

    return `export const script = \`${formatted}\``;
}
