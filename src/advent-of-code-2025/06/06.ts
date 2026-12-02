import { INPUT_06, INPUT_06_EX } from "./06-input.ts";

const input = INPUT_06;

// Part 1

console.time("one")
let sol1 = 0;

const arr1 = input
	.split("\n")
	.map(line => line.trim().split(/ +/));

for (let x = 0; x < arr1[0].length; x++) {
	let fn = arr1[arr1.length - 1][x] === "+"
		? (a: number, b: number) => a + b
		: (a: number, b: number) => a * b;

	let problemResult = parseInt(arr1[0][x]);

	for (let y = 1; y < arr1.length - 1; y++) {
		problemResult = fn(problemResult, parseInt(arr1[y][x]));
	}

	sol1 += problemResult;
}

console.timeEnd("one")
console.log("Solution 1:", sol1);



// Part 2

console.time("two")

let sol2 = 0;

let fn: (a: number, b: number) => number;
const mul = (a: number, b: number) => a * b;
const add = (a: number, b: number) => a + b;
const lines = input.split("\n");
const lastLine = lines[lines.length - 1];
let problemResult: number = null;

for (let x = 0; x < lines[0].length; x++) {
	if (lastLine[x].trim()) {
		fn = lastLine[x] === "*" ? mul : add;
		problemResult = null;
	}

	const numStr = lines
		.slice(0, -1) // all digit lines
		.map(line => line[x]) // digits of this columns
		.join(""); // combine into column num
	const num = parseInt(numStr);

	if (num) {
		problemResult = problemResult == null ? num : fn(problemResult, num);
	} else {
		sol2 += problemResult;
	}
}
sol2 += problemResult; // sum last result

console.timeEnd("two")
console.log("Solution 2:", sol2);

