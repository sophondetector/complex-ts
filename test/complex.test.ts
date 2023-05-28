import { Complex, abi, rcis, ROOT2 } from "../src/complex";
import { describe, expect, it } from "../node_modules/vitest";

describe("factory-test", () => {
    it("rcis", () => {
        rcis(1, 1);
    });
});

describe("method-tests", () => {
    it("conj", () => {
        const w = abi(1 / ROOT2, 1 / ROOT2);
        expect(w.Conj().y === -1 / ROOT2).toBe(true);
    });
});
