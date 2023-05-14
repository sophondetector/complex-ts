import { Q } from "./utils.js";
import { drawDiagonal, drawCircle } from "./drawing.js";

const NUM_CELLS = 200;
const SIDE_PIXELS = 800;
const SIDE_CELLS = Math.floor(SIDE_PIXELS / NUM_CELLS);
const BACKGROUND = "grey";
const FILL = "black";

const app = Q("#app") as HTMLCanvasElement;
app.width = app.height = SIDE_PIXELS;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

Q("#draw-button").addEventListener("click", () => {
    // drawDiagonal(ctx, NUM_CELLS, SIDE_CELLS);
    drawCircle(ctx, { x: 200, iy: 300 }, 50, {
        sideCells: SIDE_CELLS,
        fill: FILL,
    });
});

Q("#reset-button").addEventListener("click", () => {
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, SIDE_PIXELS, SIDE_PIXELS);
    ctx.fillStyle = FILL;
});

app.addEventListener("mousemove", (e) => {
    ctx.fillRect(e.offsetX, e.offsetY, SIDE_CELLS, SIDE_CELLS);
});

console.log("index loaded");
