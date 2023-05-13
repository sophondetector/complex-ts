import { Q, QQ } from "./utils.js";
import { StateDef } from "./types.js";
import { drawDiagonal } from "./drawing.js";

const NUM_CELLS = 200;
const SIDE_PIXELS = 800;
const SIDE_CELLS = Math.floor(SIDE_PIXELS / NUM_CELLS);

const BACKGROUND = "grey";
const BLACK = "black";

export const golStateMap: StateDef[] = [
    { color: BACKGROUND, name: "DEAD" },
    { color: BLACK, name: "ALIVE" },
];

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = SIDE_PIXELS;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

Q("#draw-button").addEventListener("click", () => {
    drawDiagonal(ctx, NUM_CELLS, SIDE_CELLS);
});

Q("#reset-button").addEventListener("click", () => {
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, SIDE_PIXELS, SIDE_PIXELS);
    ctx.fillStyle = BLACK;
});

app.addEventListener("mousemove", (e) => {
    ctx.fillRect(e.offsetX, e.offsetY, SIDE_CELLS, SIDE_CELLS);
});

console.log("index loaded");
