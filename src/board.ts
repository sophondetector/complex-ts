// contains basic board and cell types

// type CellBrushAtom = {
//     cellCoords: XY;
//     color: string;
// };

// type CellBrush = CellBrushAtom[];

// type CellStateMap = string[];

// class Color {
//     r: number;
//     g: number;
//     b: number;
//     a: number;

//     constructor(r: number, g: number, b: number, a: number) {
//         this.r = r;
//         this.g = g;
//         this.b = b;
//         this.a = a;
//     }

//     asString(): string {
//         throw new Error("not implemented");
//     }
// }

/**
 * if not y; y = x
 */
export class XY {
    x: number;
    y: number;

    constructor(x: number, y?: number) {
        this.x = x;
        this.y = y ?? x;
    }
}

export class Cell {
    state: number;
    constructor(state: number = 0) {
        this.state = state;
    }
}

// TODO: go back to assuming a square for the board
// TODO: de-abstract canvasBoard
// TODO: abstract away drawing functions
/**
 * Stores and manages Cell states
 * Provides Cells to requesters
 */
export class Board {
    dims: XY; // dims in cells
    _cellDims: XY; // dims OF cells
    _dimPixels: XY; // dims in pixels
    cellArray: Cell[];

    constructor(boardLen: number, cellLen: number) {
        this._dimPixels = new XY(boardLen);
        this._cellDims = new XY(cellLen);
        this.dims = new XY(
            this._dimPixels.x / this._cellDims.x,
            this._dimPixels.y / this._cellDims.y
        );
        this.cellArray = this.initCells();
    }

    initCells(): Cell[] {
        let arr: Cell[] = [];
        for (let i = 0; i < this.dims.x; i++) {
            for (let j = 0; j < this.dims.y; j++) {
                arr.push(new Cell());
            }
        }
        return arr;
    }

    cellByCoords(coords: XY): Cell {
        const idx = coords.x * this.dims.x + (this.dims.y % coords.y);
        return this.cellArray[idx];
    }
}

export class CanvasBoard extends Board {
    ctx: CanvasRenderingContext2D;
    backgroundColor: string | string;
    fillstring: string | string;

    constructor(
        boardLen: number,
        cellLen: number,
        ctx: CanvasRenderingContext2D,
        backgroundColor: string = "grey",
        fillstring: string = "white"
    ) {
        super(boardLen, cellLen);
        this.ctx = ctx;
        this.backgroundColor = backgroundColor;
        this.fillstring = fillstring;
    }

    reset(): void {
        const tmp = this.ctx.fillStyle;
        this.ctx.fillStyle = this.backgroundColor as string;
        this.ctx.fillRect(0, 0, this._dimPixels.x, this._dimPixels.y);
        this.ctx.fillStyle = tmp;
    }

    drawGrid(color: string = "red"): void {
        this.ctx.strokeStyle = color;
        for (let i = 1; i < this._cellDims.x; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.dims.x, 0);
            this.ctx.lineTo(i * this.dims.x, this._dimPixels.y);
            this.ctx.stroke();
        }

        for (let j = 1; j < this._cellDims.y; j++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, j * this.dims.y);
            this.ctx.lineTo(this._dimPixels.x, j * this.dims.y);
            this.ctx.stroke();
        }
    }
}
