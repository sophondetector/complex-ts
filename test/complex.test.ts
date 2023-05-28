import { abi, rcis } from "../src/complex";
import { describe, assert, it } from "../node_modules/vitest";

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
        assert(w.x === z.x && w.y === -z.y);
    });

    it("Mul", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Mul(z);
        assert(closeEq(ans.r, w.r * z.r));
        assert(closeEq(ans.th, w.th + z.th));
    });

    it("Div", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Div(z);
        assert(closeEq(ans.r, w.r / z.r));
        assert(closeEq(ans.th, w.th - z.th));
    });

    it("Sum", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const z = abi(1 / 2, ROOT3 / 2);
        const ans = w.Sum(z);
        assert(closeEq(ans.x, w.x + z.x));
        assert(closeEq(ans.y, w.y + z.y));
    });

    it("Pow", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        const ans = w.Pow(4);
        assert(closeEq(ans.x, -1));
        assert(closeEq(ans.y, 0));
    });

    it("Exp", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        w.Exp(w);
    });
});
