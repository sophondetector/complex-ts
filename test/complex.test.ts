import { abi, rcis } from "../src/complex";
import { describe, expect, it } from "../node_modules/vitest";

const ROOT2 = Math.sqrt(2);
const ROOT3 = Math.sqrt(3);
const TWOPI = Math.PI * 2;

function closeEq(a: number, b: number, err: number = 1e-10) {
    if (Math.abs(a - b) > err) {
        throw new Error(`${a} != ${b}`);
    }
    return true;
}

describe("factory-tests", () => {
    it("rcis", () => {
        rcis(1, 1);
    });

    it("abi", () => {
        abi(1, 1);
    });
});

describe("method-tests", () => {
    it("Conj", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = w.Conj();
        expect(w.x === z.x && w.y === -z.y);
    });

    it("Mul", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Mul(z);
        expect(closeEq(ans.r, w.r * z.r));
        expect(closeEq(ans.th, w.th + z.th));
    });

    it("Div", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Div(z);
        expect(closeEq(ans.r, w.r / z.r));
        expect(closeEq(ans.th, w.th - z.th));
    });

    it("Sum", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Sum(z);
        expect(closeEq(ans.x, w.x + z.x));
        expect(closeEq(ans.y, w.y + z.y));
    });

    it("Pow", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const ans = w.Pow(4);
        expect(closeEq(ans.x, -1));
        expect(closeEq(ans.y, 0));
    });

    it("Exp", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        w.Exp(w);
    });
});
