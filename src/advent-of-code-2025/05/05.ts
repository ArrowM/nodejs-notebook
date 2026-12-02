import { INPUT_05, INPUT_05_EX } from "./05-input.ts";

const input = INPUT_05;

// Part 1

console.time("one")
let sol1 = 0;

let [ranges, ids] = input
	.split("\n\n")
	.map(group => group
		.split("\n")
		.map(line => line
			.split("-")
			.map(num => parseInt(num))
		)
	)

for (const id of ids) {
	for (const range of ranges) {
		if (id[0] >= range[0] && id[0] <= range[1]) {
			sol1++;
			break;
		}
	}
}

console.timeEnd("one")
console.log("Solution 1:", sol1);


console.time("two")

let sol2 = 0;

// Combine all overlapping
for (let i = 0; i < ranges.length; i++) {
	// console.log(i, "/", ranges.length);
	for (let j = 0; j < ranges.length; j++) {
		const range1 = ranges[i];
		const range2 = ranges[j];
		// Skip comparisons of deleted ranges or same range
		if (range1 === null || range2 === null || i === j) {
			continue;
		}

		// If ranges overlap
		if (
			(range1[0] >= range2[0] && range1[0] <= range2[1]) ||
			(range1[1] >= range2[0] && range1[1] <= range2[1])
		) {
			// Delete range1
			ranges[i] = null;
			// Merge range1 and range2, place into slot of range2
			ranges[j] = [Math.min(range1[0], range2[0]), Math.max(range1[1], range2[1])];
		}
	}
}

// Sum range lengths
for (const range of ranges.filter(Boolean)) {
	sol2 += range[1] - range[0] + 1;
}

console.timeEnd("two")
console.log("Solution 2:", sol2);
