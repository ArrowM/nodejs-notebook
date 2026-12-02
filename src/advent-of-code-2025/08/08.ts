import { INPUT_08 } from "./08-input.ts";

const input = INPUT_08;

// Part 1

console.time("one");

function calcDist([x1, y1, z1]: number[], [x2, y2, z2]: number[]) {
	return Math.hypot(x2 - x1, y2 - y1, z2 - z1);
}

const points = input
	.split("\n")
	.map(l => l.split(",").map(n => parseInt(n)));

let connections: { p1: number[], p2: number[], d: number }[] = [];

for (let i = 0; i < points.length; i++) {
	for (let j = i + 1; j < points.length; j++) {
		connections.push({ p1: points[i], p2: points[j], d: calcDist(points[i], points[j]) });
	}
}

const pointToCircuit = new Map<number[], Set<number[]>>();

connections
	.sort((a, b) => a.d - b.d)
	.slice(0, 1000)
	.forEach(conn => {
		const combined = new Set([
			conn.p1,
			conn.p2,
			...pointToCircuit.get(conn.p1) ?? [],
			...pointToCircuit.get(conn.p2) ?? [],
		]);
		combined.forEach(p => pointToCircuit.set(p, combined));
	});

const circuits = [...new Set([...pointToCircuit.values()])];
const sol1 = circuits
	.sort((a, b) => b.size - a.size)
	.slice(0, 3)
	.reduce((tot, cir) => tot * (cir.size), 1);

console.timeEnd("one");
console.log("Solution 1:", sol1);

// Part 2

console.time("two");
let sol2 = 0;

for (const conn of connections) {
	const combined = new Set([
		conn.p1,
		conn.p2,
		...pointToCircuit.get(conn.p1) ?? [],
		...pointToCircuit.get(conn.p2) ?? [],
	]);
	combined.forEach(p => pointToCircuit.set(p, combined));

	if (combined.size === points.length) {
		sol2 = conn.p1[0] * conn.p2[0];
		break;
	}
}

console.timeEnd("two");
console.log("Solution 2:", sol2);
