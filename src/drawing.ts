export const TWOPI = 2 * Math.PI;
export const ROOT2 = Math.sqrt(2);

export type ComplexNumber = {
    x: number;
    iy: number;
};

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

export function aToC(th: number): ComplexNumber {
    return {
        x: _closeToZero(Math.cos(th)),
        iy: _closeToZero(Math.sin(th)),
    };
}

// TODO: precompute and cache different sizes and compose later with a multifunction
// TODO: somehow make DELTA proportional to SIDE_NUM
export const plotCircle = function* (
    r: number = 1,
    num: number = 100
): Generator<ComplexNumber> {
    const delta = TWOPI / num;
    for (let i = 0; i < TWOPI; i += delta) {
        const ans = aToC(i);
        ans.x *= r;
        ans.iy *= r;
        yield ans;
        // console.log(i, ans);
    }
};

export function complexAdd(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    return {
        x: a.x + b.x,
        iy: a.iy + b.iy,
    };
}

function _getNum(r: number, cellSize: number, spread: number = 0.8): number {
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
    for (const xiy of plotCircle(r, _getNum(r, cellSize, spread))) {
        const loc = complexAdd(xiy, c);
        ctx.fillRect(loc.x, loc.iy, cellSize, cellSize);
    }
    console.log("circle done");
}
