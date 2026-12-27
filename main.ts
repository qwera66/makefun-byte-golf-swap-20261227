import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory).sort()[0];
const text = readFileSync(`${inputDirectory}/${fileName}`, "utf8");

function swapPairs(line: string): string {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    [characters[index], characters[index + 1]] = [
      characters[index + 1],
      characters[index],
    ];
  }
  return characters.join("");
}

const swappedLines = text.split("\n").map(swapPairs);

const outputName = fileName.replace(/\.in$/, ".out");
const outputPath = `${outputDirectory}/${outputName}`;
writeFileSync(outputPath, swappedLines.join("\n"));
