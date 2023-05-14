export const TWOPI = 2 * Math.PI;

export type ComplexNumber = {
    x: number;
    iy: number;
};

export function drawDiagonal(
    ctx: CanvasRenderingContext2D,
    numCells: number,
    sideCells: number
): void {
    for (var i = 0; i < numCells; i++) {
        let xy = i * sideCells;
        ctx.fillRect(xy, xy, sideCells, sideCells);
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

export function drawCircle(
    ctx: CanvasRenderingContext2D,
    c: ComplexNumber,
    r: number,
    opts: {
        sideCells: number;
        fill: string;
        num: number;
    }
): void {
    console.log(...arguments);
    ctx.fillStyle = opts.fill;
    for (const xiy of plotCircle(r, opts.num)) {
        const loc = complexAdd(xiy, c);
        ctx.fillRect(loc.x, loc.iy, opts.sideCells, opts.sideCells);
    }
    console.log("circle done");
}
