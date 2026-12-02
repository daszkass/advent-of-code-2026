import { open } from "node:fs/promises";

const file = await open("./day-1/input");

const input: string[] = [];
for await (const line of file.readLines()) {
  input.push(line);
}

const frequency: Record<string, number> = {};

for (const value of input) {
  if (frequency[value]) {
    frequency[value] += 1;
  } else {
    frequency[value] = 1;
  }
}

const topThreeSortedKeys = Object.keys(frequency)
  .sort((a, b) => frequency[b] - frequency[a])
  .slice(0, 3);

const solution = topThreeSortedKeys.reduce((acc, v) => acc * parseInt(v), 1);

console.log(solution);
