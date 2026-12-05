import { INPUT_01 } from "./01-input.ts";

const input = INPUT_01;

// generate a list of id counts
const countById: Record<string, number> = {};
input.split("\n").forEach(s => countById[s] = (countById[s] ?? 0) + 1);
const entries = Object.entries(countById).map(([id, cnt]) => ({id, cnt}));

// sort and pick the top and bottom 3
entries.sort((a, b) => a.cnt - b.cnt);
const top3 = entries.slice(entries.length - 3);
const bot3 = entries.slice(0, 3);

// multiply to get solutions
const sol1 = top3.reduce((a, e) => a * +e.id, 1);
const sol2 = bot3.reduce((a, e) => a * +e.id, 1);

console.log(sol1);
console.log(sol2);