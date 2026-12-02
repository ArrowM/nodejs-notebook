import { INPUT_07, INPUT_07_EX } from "./07-input.ts";

const input = INPUT_07;

// Part 1

console.time("one");
let sol1 = 0;

const tachIdxs = new Set<number>();
tachIdxs.add(input.indexOf("S"));

input
	.split("\n")
	.forEach(line => {
		tachIdxs.forEach(prevIdx => {
			if (line[prevIdx] === "^") {
				tachIdxs.delete(prevIdx);
				tachIdxs.add(prevIdx - 1);
				tachIdxs.add(prevIdx + 1);
				sol1++;
			}
		});
	});

console.timeEnd("one");
console.log("Solution 1:", sol1);

// Part 2

console.time("two");
let sol2 = 0;

const tachMap = new Map<number, number>();
tachMap.set(input.indexOf("S"), 1);

input
	.split("\n")
	.forEach(line => {
		tachMap.forEach((prevTls, prevIdx) => {
			if (line[prevIdx] === "^") {
				tachMap.delete(prevIdx);
				tachMap.set(prevIdx - 1, (tachMap.get(prevIdx - 1) ?? 0) + prevTls);
				tachMap.set(prevIdx + 1, (tachMap.get(prevIdx + 1) ?? 0) + prevTls);
			}
		});
	});

sol2 = tachMap.values().reduce((a, b) => a + b, 0);

console.timeEnd("two");
console.log("Solution 2:", sol2);
