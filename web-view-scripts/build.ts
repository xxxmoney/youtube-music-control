
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, basename, resolve } from "node:path";

const basePath = resolve(import.meta.dirname);

const scriptsPath = join(basePath, "./scripts");
const files = readdirSync(scriptsPath)
    .filter(file => file.endsWith(".js"));

for (const file of files) {
    const fileName = basename(file, ".js");

    const inputPath = join(basePath, `./scripts/${fileName}.js`);
    const outputPath = join(basePath, `./generated/${fileName}.ts`);

    const content = readFileSync(inputPath).toString("utf-8");
    const formattedContent = formatContent(content);
    writeFileSync(outputPath, formattedContent);
}

function formatContent(content: string) {
    const formatted = content
        .replaceAll("\n", "")
        .replaceAll("\t", "");

    return `export const script = \`${formatted}\``;
}
