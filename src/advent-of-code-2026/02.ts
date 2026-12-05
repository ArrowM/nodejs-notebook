import { INPUT_02 } from "./02-input.ts";

const input = INPUT_02;

// 1. Make a cost lookup table (row is the current position, column is the target position)
//    r o y g b v
// r  6 1 2 3 4 5
// o  5 6 1 2 3 4
// y  4 5 4 3 2 1
// g  3 4 5 6 1 2
// b  2 3 4 5 6 1
// v  1 2 3 4 5 6


const charToIdx = Object.fromEntries("roygbv".split("").map((c, i) => [c, i]))
let row = Array.from({length: 6}, (_, i) => i + 1);
let distLookupTable = Array.from({length: 6}, (_, i) => [...row.slice(5 - i), ...row.slice(0, 5 - i)]);
// console.log(distLookupTable);

// for each instruction, accumulate the cost, and update the current position
function countDistance(str) {
	let pos = "r";
	return str.split("").reduce((acc, nxt) =>
			acc + distLookupTable[charToIdx[pos]][charToIdx[pos = nxt]],
		0);
}

const sol1 = countDistance(input);
console.log(sol1);


const maxCostCharToIdx = Object.fromEntries("rvbgyo".split("").map((c, i) => [c, i]))

const maxDistInput = input.split("").sort((a, b) => maxCostCharToIdx[a] - maxCostCharToIdx[b]).join("");
// console.log(maxDistInput);

const sol2 = countDistance(maxDistInput);
console.log(sol2);