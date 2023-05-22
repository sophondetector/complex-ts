import { coordC, polarC, TWOPI } from "./complex.js";

for (let i = 0; i < 8; i++) {
    const th = i * (TWOPI / 8);
    const zp = polarC(1, th);
    console.log(`INPUT: ${th}, 1`);
    console.log(JSON.stringify(zp, undefined, " "), "\n");
}

console.log("\n\n\n");

for (let i = 0; i < 8; i++) {
    const th = i * (TWOPI / 8);
    const cth = Math.cos(th);
    const sth = Math.sin(th);
    const zc = coordC(Math.cos(th), Math.sin(th));
    console.log(`INPUT: ${cth}, ${sth}`);
    console.log(JSON.stringify(zc, undefined, " "), "\n");
}

const a = coordC(1, 1);
console.log("----");
console.log(a.print(), "Conj->", a.Conj().print());

console.log("----");
console.log(a.print(), "Pow(2)->", a.Pow(2).print());

console.log("----");
console.log(a.print(), "Pow(5)->", a.Pow(5).print());
