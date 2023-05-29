import { abi, rcis } from "../src/complex";
import { describe, expect, it } from "../node_modules/vitest";

const ROOT2 = Math.sqrt(2);
const ROOT3 = Math.sqrt(3);
const TWOPI = Math.PI * 2;

// TODO: see if there is something in api for closeEq
function closeEq(a: number, b: number, err: number = 1e-10) {
    if (Math.abs(a - b) > err) {
        throw new Error(`${a} != ${b}`);
    }
    return true;
}

// TODO: add expected values for complex factory tests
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
        expect(w.x).toBe(z.x);
        expect(w.y).toBe(-z.y);
    });

    it("Eq", () => {
        expect(abi(1, 1).Eq(abi(1, 1))).toBe(true);
    });

    it("Mul", () => {
        const q = abi(1, 1);
        const p = abi(3, 4);
        const ans = q.Mul(p);
        const expected = abi(-1, 7);
        expect(ans.Eq(expected)).toBe(true);
    });

    it("Div", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Div(z);
        expect(closeEq(ans.r, w.r / z.r)).toBe(true);
        expect(closeEq(ans.th, w.th - z.th)).toBe(true);
    });

    it("Sum", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Sum(z);
        expect(closeEq(ans.x, w.x + z.x)).toBe(true);
        expect(closeEq(ans.y, w.y + z.y)).toBe(true);
    });

    it("Pow", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const ans = w.Pow(4);
        expect(closeEq(ans.x, -1)).toBe(true);
        expect(closeEq(ans.y, 0)).toBe(true);
    });

    it("ComplexPow", () => {
        // (-0.7530458367485594, -0.9864287886477446j) [from Python]
        const a = abi(2, 3);
        const b = abi(4, 5);

        const expected = abi(-0.7530458367485594, -0.9864287886477446);
        const ans = a.Pow(b);

        expect(ans.x).toBe(expected.x);
        expect(ans.y).toBe(expected.y);
    });

    it("Exp", () => {
        const ipi = abi(0, Math.PI);
        const ans = ipi.Exp();
        const ex = abi(-1, 0);

        expect(ans.x).toBe(ex.x);
        expect(Math.round(ans.y)).toBe(ex.y);
    });
});
