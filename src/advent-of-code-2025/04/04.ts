import { INPUT_04, INPUT_04_EX } from "./04-input.ts";

const input = INPUT_04;

// Part 1

console.time("one")

const inputArr = input.split("\n").map(line => line.split(""));
const height = inputArr.length;
const width = inputArr[0].length;

function performRemovalStep(inputArr: string[][]) {
	let output = Array(height).fill(null).map(() => Array(width).fill(null));
	let numRemoved = 0;

	for (let i = 0; i < height; i++) {
		for (let j = 0; j < width; j++) {
			const isRoll = inputArr[i][j] === "@";
			if (!isRoll) {
				output[i][j] = ".";
				continue;
			}

			let adjRolls = 0;
			for (let a = -1; a <= 1; a++) {
				for (let b = -1; b <= 1; b++) {
					if (inputArr[i + a]?.[j + b] === "@") {
						adjRolls++;
					}
				}
			}

			// 4 since we count the center of the 3x3 which is always a roll.
			if (adjRolls <= 4) {
				output[i][j] = "X";
				numRemoved++;
			} else {
				output[i][j] = "@";
			}
		}
	}
	return {output, numRemoved}
}

const result1 = performRemovalStep(inputArr);

// for (const line of result.output) {
// 	console.log(line.join(""));
// }

console.timeEnd("one")
console.log("Solution 1:", result1.numRemoved);

// Part 2

console.time("two")
let sol2 = 0;

let result2 = performRemovalStep(inputArr);

while (result2.numRemoved !== 0) {
	// for (const line of result2.output) {
	// 	console.log(line.join(""));
	// }
	// console.log();

	sol2 += result2.numRemoved;
	result2 = performRemovalStep(result2.output);
}

console.timeEnd("two")
console.log("Solution 2:", sol2);
