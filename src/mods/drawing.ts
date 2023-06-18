import { abi, Complex } from "./complex.js";

const TWOPI = Math.PI * 2;

export interface Coord {
    x: number;
    y: number;
}

export function line(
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

export function circle(
    ctx: CanvasRenderingContext2D,
    r: number,
    x: number,
    y: number,
    strokeStyle: string = `rgba(0, 0, 0, 1)`,
    fillStyle: string = `rgba(0, 0, 0, 1)`
): void {
    ctx.strokeStyle = strokeStyle;
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fill();
}

export function* plotNGon(
    c: Coord,
    r: number = 1,
    n: number = 100
): Generator<Complex> {
    const cpx = abi(c.x, c.y);
    const ddt = TWOPI / n;
    for (let i = 0; i < TWOPI; i += ddt) {
        yield cpx.Sum(abi(Math.cos(i) * r, Math.sin(i) * r));
    }
}
