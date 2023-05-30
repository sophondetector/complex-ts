import { Board } from "../src/mods/board";
import { describe, it } from "../node_modules/vitest";

describe("constructor test", () => {
    const mx = {};
    it("board constructor", () => {
        const b = new Board(mx as CanvasRenderingContext2D, 2000, 20);
    });
});
