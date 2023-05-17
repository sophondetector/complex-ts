export const TWOPI = 2 * Math.PI;
export const ROOT2 = Math.sqrt(2);

// TODO: make |z|cis(theta) the primary rep
interface ComplexInterface {
    x: number;
    iy: number;
    asStr(): string;
}

export class ComplexNumber implements ComplexInterface {
    x: number;
    iy: number;

    constructor(x: number, iy: number) {
        this.x = x;
        this.iy = iy;
    }

    asStr() {
        return `<${this.x} + i${this.iy}>`;
    }
}

export function drawDiagonal(
    ctx: CanvasRenderingContext2D,
    numCells: number,
    cellSize: number
): void {
    for (var i = 0; i < numCells; i++) {
        let xy = i * cellSize;
        ctx.fillRect(xy, xy, cellSize, cellSize);
    }
}

function _closeToZero(x: number, thresh: number = Math.pow(10, -15)): number {
    return Math.abs(x) < thresh ? 0 : x;
}

export function angToCpx(th: number): ComplexNumber {
    return new ComplexNumber(
        _closeToZero(Math.cos(th)),
        _closeToZero(Math.sin(th))
    );
}

// TODO: precompute and cache different sizes and compose later with a multifunction
export const plotCircle = function* (
    r: number = 1,
    num: number = 100
): Generator<ComplexNumber> {
    const delta = TWOPI / num;
    for (let i = 0; i < TWOPI; i += delta) {
        const ans = angToCpx(i);
        ans.x *= r;
        ans.iy *= r;
        yield ans;
        // console.log(i, ans);
    }
};

export function complexAdd(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    return new ComplexNumber(a.x + b.x, a.iy + b.iy);
}

export function complexMulti(
    a: ComplexNumber,
    b: ComplexNumber
): ComplexNumber {
    return new ComplexNumber(a.x * b.x + a.iy * b.iy, a.x * b.iy + a.iy * b.x);
}

function _getCircleDrawNum(
    r: number,
    cellSize: number,
    spread: number = 0.8
): number {
    return (TWOPI * r) / (ROOT2 * spread * cellSize);
}

export function drawCircle(
    ctx: CanvasRenderingContext2D,
    c: ComplexNumber,
    r: number,
    cellSize: number,
    fill: string,
    spread: number = 1
): void {
    console.log(...arguments);
    ctx.fillStyle = fill;
    for (const xiy of plotCircle(r, _getCircleDrawNum(r, cellSize, spread))) {
        const loc = complexAdd(xiy, c);
        ctx.fillRect(loc.x, loc.iy, cellSize, cellSize);
    }
    console.log("circle done");
}
