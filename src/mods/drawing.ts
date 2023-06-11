import { abi, Complex } from "./complex.js";

const TWOPI = Math.PI * 2;

export interface Coord {
    x: number;
    y: number;
}

export function drawLine(
    ctx: CanvasRenderingContext2D,
    start: Coord,
    end: Coord,
    color: string | CanvasGradient,
    width: number
): void {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
}

export function resetCanvas(
    ctx: CanvasRenderingContext2D,
    background: string | CanvasGradient,
    canvasSize: number
): void {
    const tmp = ctx.fillStyle;
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.fillStyle = tmp;
}

export function* plotNGon(
    c: Complex,
    r: number = 1,
    n: number = 100
): Generator<Complex> {
    const ddt = TWOPI / n;
    for (let i = 0; i < TWOPI; i += ddt) {
        yield c.Sum(abi(Math.cos(i) * r, Math.sin(i) * r));
    }
}

export function testDraw(ctx: CanvasRenderingContext2D) {
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 3; j++) {
            ctx.beginPath();
            const x = 25 + j * 50; // x coordinate
            const y = 25 + i * 50; // y coordinate
            const radius = 20; // Arc radius
            const startAngle = 0; // Starting point on circle
            const endAngle = Math.PI + (Math.PI * j) / 2; // End point on circle
            const counterclockwise = i % 2 !== 0; // clockwise or counterclockwise

            ctx.arc(x, y, radius, startAngle, endAngle, counterclockwise);

            if (i > 1) {
                ctx.fill();
            } else {
                ctx.stroke();
            }
        }
    }
}

export function drawManyCircles(
    ctx: CanvasRenderingContext2D,
    num: number,
    delta: number,
    scalex: number,
    scaley: number
) {
    //@ts-ignore
    const getStyle = (r, g) => {
        const cv = [255 - delta * r, 255 - delta * g];
        return `rgb(0, ${cv[0]}, ${cv[1]})`;
    };

    for (let i = 0; i < num; i++) {
        for (let j = 0; j < num; j++) {
            ctx.strokeStyle = getStyle(i, j);
            ctx.beginPath();
            ctx.arc(
                scalex / 2 + j * scalex,
                scaley / 2 + i * scaley,
                scaley / 2,
                0,
                2 * Math.PI,
                true
            );
            ctx.stroke();
        }
    }
}
