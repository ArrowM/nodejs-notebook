import { INPUT_03 } from "./03-input.ts";

const input = INPUT_03;

// Part 1

console.time("one");
let sol1 = 0;

input
	.split("\n")
	.forEach((bank) => {
		let maxA = 0, maxB = 0;
		for (let i = 0; i < bank.length; i++) {
			const num = parseInt(bank.at(i));
			if (num > maxA && i !== bank.length - 1) {
				maxA = num;
				maxB = 0;
			}
			else if (num > maxB) {
				maxB = num;
			}
		}
		const res = (maxA * 10) + maxB;
		sol1 += res;
		// console.log(res);
	});

console.timeEnd("one");
console.log("Solution 1:", sol1);


// Part 2

console.time("two");
let sol2 = 0;
const JOLTAGE_DIGITS = 12;

input
	.split("\n")
	.map((bankStr) => bankStr.split("").map(c => parseInt(c)))
	.forEach((bank) => {
		let result = "";
		let leftIdxBound = 0;

		for (let dig = 0; dig < JOLTAGE_DIGITS; dig++) {
			let maxNum = 0;

			for (let i = leftIdxBound; i <= bank.length - JOLTAGE_DIGITS + dig; i++) {
				if (bank[i] > maxNum) {
					maxNum = bank[i];
					leftIdxBound = i + 1;

					if (maxNum === 9) {
						break;
					}
				}
			}

			result += maxNum;
		}

		sol2 += parseInt(result);
		// console.log(result);
	});

console.timeEnd("two");
console.log("Solution 2:", sol2);
