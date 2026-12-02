import { INPUT_02, INPUT_02_EX } from "./02-input.ts";

const input = INPUT_02;

// Part 1


console.time("one")
let sol1 = 0;
input
	.split(",")
	.forEach(line => {
		const [start, end] = line.split("-").map(n => parseInt(n));
		for (let num = start; num <= end; num++) {
			if (/^(\d+?)\1$/.test(String(num))) {
				// console.log(num);
				sol1 += num;
			}
		}
	});
console.timeEnd("one")
console.log("Solution 1:", sol1);

// Part 2

console.time("two")
let sol2 = 0
input
	.split(",")
	.forEach(line => {
		const [start, end] = line.split("-").map(n => parseInt(n));
		for (let num = start; num <= end; num++) {
			if (/^(\d+?)\1+$/.test(String(num))) {
				// console.log(num);
				sol2 += num;
			}
		}
	});
console.timeEnd("two")
console.log("Solution 2:", sol2);