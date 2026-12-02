import { INPUT_01, INPUT_01_EX } from "./01-input.ts";

const input = INPUT_01;
let val: number;
let sol1 = 0;
let sol2 = 0;

// Part 1

val = 50;
input
	.split("\n")
	.forEach((line) => {
		const direction = line.at(0) === "R" ? 1 : -1;
		const amount = parseInt(line.substring(1));
		val = ((val + direction * amount) + 100) % 100;
		if (val === 0) {
			sol1++;
		}
	});

console.log(sol1);

// Part 2

val = 50;
input
	.split("\n")
	.forEach((line) => {
		const direction = line.at(0) === "R" ? 1 : -1;
		const amount = parseInt(line.substring(1));
		for (let i = 0; i < amount; i++) {
			val = (val + direction + 100) % 100;
			if (val === 0) {
				sol2++;
			}
		}
	});

console.log(sol2);