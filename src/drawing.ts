export const TWOPI = 2 * Math.PI;
export const ROOT2 = Math.sqrt(2);

interface ComplexInterface {
    x: number;
    iy: number;
    r: number;
    th: number;
    printCoords(): string;
    printPolar(): string;
    print(): string;
    _updatePolar(): void;
    _updateCoords(): void;
}

interface PolarInput {
    r: number;
    th: number;
}

interface CoordInput {
    x: number;
    iy: number;
}

export class ComplexNumber implements ComplexInterface {
    x: number;
    iy: number;
    r: number;
    th: number;

    constructor(x: number, iy: number) {
        this.x = x;
        this.iy = iy;
        this.r = Math.sqrt(x * x + iy * iy);
        this.th = Math.atan(iy / x);
    }

    _updateCoords(): void {
        this.x = this.r * Math.cos(this.th);
        this.iy = this.r * Math.sin(this.th);
    }

    _updatePolar(): void {
        this.r = Math.sqrt(this.x * this.x + this.iy * this.iy);
        this.th = Math.atan(this.iy / this.x);
    }

    printCoords() {
        return `<${this.x} + i${this.iy}>`;
    }

    printPolar() {
        return `<${this.r}cis( ${this.th})>`;
    }

    print() {
        return `${this.printCoords()} | ${this.printPolar()}`;
    }
}

// function _closeToZero(x: number, thresh: number = Math.pow(10, -15)): number {
//     return Math.abs(x) < thresh ? 0 : x;
// }

// export function rad2Cx(th: number): ComplexNumber {
//     return new ComplexNumber(
//         _closeToZero(Math.cos(th)),
//         _closeToZero(Math.sin(th))
//     );
// }

/**
 *
 * @param th angle in radians
 * @returns ComplexNumber coordinate rep
 */
export function rad2Cx(th: number): ComplexNumber {
    return new ComplexNumber(Math.cos(th), Math.sin(th));
}

export function cxSum(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    return new ComplexNumber(a.x + b.x, a.iy + b.iy);
}

export function cxMul(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    return new ComplexNumber(a.x * b.x - a.iy * b.iy, a.x * b.iy + a.iy * b.x);
}

export function* plotCircle(
    r: number = 1,
    num: number = 100
): Generator<ComplexNumber> {
    const delta = TWOPI / num;
    for (let i = 0; i < TWOPI; i += delta) {
        const ans = rad2Cx(i);
        ans.x *= r;
        ans.iy *= r;
        yield ans;
    }
}

export function drawCircle(
    ctx: CanvasRenderingContext2D,
    c: ComplexNumber,
    r: number,
    cellSize: number,
    fill: string,
    spread: number = 1
): void {
    // console.log(...arguments);
    ctx.fillStyle = fill;
    const drawNum = (TWOPI * r) / (ROOT2 * spread * cellSize);
    for (const xiy of plotCircle(r, drawNum)) {
        const loc = cxSum(xiy, c);
        ctx.fillRect(loc.x, loc.iy, cellSize, cellSize);
    }
}
