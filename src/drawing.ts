import { cxCoord, TWOPI, ROOT2, ComplexInterface } from "./complex.js";

interface Coord {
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
    // console.log(...arguments);

    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
}

export function* plotNGon(
    c: ComplexInterface,
    r: number = 1,
    n: number = 100
): Generator<ComplexInterface> {
    const ddt = TWOPI / n;
    for (let i = 0; i < TWOPI; i += ddt) {
        yield c.Sum(cxCoord(Math.cos(i) * r, Math.sin(i) * r));
    }
}

// TODO: transition to drawNGon
// export function drawCircle(
//     ctx: CanvasRenderingContext2D,
//     c: ComplexInterface,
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

export function testDraw(ctx) {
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
