import { ComplexNumber, TWOPI, ROOT2, Coord } from "./complex.js";

export function drawLine(
    ctx: CanvasRenderingContext2D,
    start: Coord,
    end: Coord,
    color: string,
    width: number
): void {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
}

export function* plotNGon(
    c: ComplexNumber,
    r: number = 1,
    n: number = 100
): Generator<ComplexNumber> {
    const ddt = TWOPI / n;
    for (let i = 0; i < TWOPI; i += ddt) {
        yield c.Sum(new ComplexNumber(Math.cos(i) * r, Math.sin(i) * r));
    }
}

// TODO: transition to drawNGon
// export function drawCircle(
//     ctx: CanvasRenderingContext2D,
//     c: ComplexNumber,
//     r: number,
//     cellSize: number,
//     fill: string,
//     spread: number = 1
// ): void {
//     ctx.fillStyle = fill;
//     const drawNum = (TWOPI * r) / (ROOT2 * spread * cellSize);
//     for (const Coord of plotCircle(r, drawNum)) {
//         const loc = cxSum(Coord, c);
//         ctx.fillRect(loc.x, loc.y, cellSize, cellSize);
//     }
// }
