import { Q, QQ } from "./mods/utils.js";

type Vec2 = [number, number];

const TITLE = "blank .app";
const DIMS: Vec2 = [1500, 900];
const CENTER: Vec2 = DIMS.map((n) => n / 2);

const app = Q("#app") as HTMLCanvasElement;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;

app.width = DIMS[0];
app.height = DIMS[1];

QQ(".title").forEach((n) => (n.textContent = TITLE));

ctx.moveTo(...CENTER);
ctx.lineTo(DIMS[0], 0);
ctx.stroke();
