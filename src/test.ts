import { cxCoord, cxPolar, TWOPI } from "./complex.js";

for (let i = 0; i < 8; i++) {
    const th = i * (TWOPI / 8);
    const zp = cxPolar(1, th);
    console.log(`INPUT: ${th}, 1`);
    console.log(JSON.stringify(zp, undefined, " "), "\n");
}

console.log("\n\n\n");

for (let i = 0; i < 8; i++) {
    const th = i * (TWOPI / 8);
    const cth = Math.cos(th);
    const sth = Math.sin(th);
    const zc = cxCoord(Math.cos(th), Math.sin(th));
    console.log(`INPUT: ${cth}, ${sth}`);
    console.log(JSON.stringify(zc, undefined, " "), "\n");
}

console.log("\n\n\n");

const a = cxCoord(1, 1);
console.log(a.print(), "->", a.Conj().print());
