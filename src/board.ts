// contains basic board types

class Color {
    r: number;
    g: number;
    b: number;
    a: number;

    constructor(r: number, g: number, b: number, a: number) {
        this.r = r;
        this.g = g;
        this.b = b;
        this.a = a;
    }

    asString(): string {
        throw new Error("not implemented");
    }
}

/**
 * xy dims of a thing
 * new Dims(1, 2) -> (1i, 2j)
 * new Dims(2) -> (2i, 2j)
 */
export class Dims {
    x: number;
    y: number;

    constructor(x: number, y?: number) {
        this.x = x;
        this.y = y ?? x;
    }
}

export class Coords {
    x: number;
    y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }
}

export class Cell {
    pCoords: Coords; // upper left pixel
    cCoords: Coords; // cell coords
    dims: Dims; // size in pixels
    color: Color; // current color

    // TODO cells should have state not color
    // "color" is something that should be handled by the Board while
    // interpretting the state
    constructor(pCoords: Coords, cCoords: Coords, dims: Dims, color: Color) {
        this.pCoords = pCoords;
        this.cCoords = cCoords;
        this.dims = dims;
        this.color = color;
    }
}

/**
 * Stores and manages Cell states
 * Provides Cells to requesters
 */
export class Board {
    dims: Dims; // dims in cells
    _cellDims: Dims; // dims OF cells
    _dimPixels: Dims; // dims in pixels // TODO this should be abstracted away from main board implementation
    cellArray: Cell[];

    constructor(boardLen: number, cellLen: number) {
        this._dimPixels = new Dims(boardLen);
        this._cellDims = new Dims(cellLen);
        this.dims = new Dims(
            this._dimPixels.x / this._cellDims.x,
            this._dimPixels.y / this._cellDims.y
        );
        this.cellArray = this.initCells();
    }

    initCells(): Cell[] {
        let arr: Cell[] = [];
        for (let i = 0; i < this.dims.x; i++) {
            for (let j = 0; j < this.dims.y; j++) {
                arr.push(
                    new Cell(
                        new Coords(i * this._cellDims.x, j * this._cellDims.y),
                        new Coords(i, j),
                        new Dims(this._cellDims.x, this._cellDims.y),
                        new Color(1, 1, 0, 1)
                    )
                );
            }
        }
        return arr;
    }

    cellByCoords(coords: Coords): Cell {
        const idx = coords.x * this.dims.x + (this.dims.y % coords.y);
        return this.cellArray[idx];
    }
}

export class CanvasBoard extends Board {
    ctx: CanvasRenderingContext2D;
    backgroundColor: Color | string;
    fillColor: Color | string;

    constructor(
        boardLen: number,
        cellLen: number,
        ctx: CanvasRenderingContext2D,
        backgroundColor: Color | string = "grey",
        fillColor: Color | string = "white"
    ) {
        super(boardLen, cellLen);
        this.ctx = ctx;
        this.backgroundColor = backgroundColor;
        this.fillColor = fillColor;
    }

    reset(): void {
        const tmp = this.ctx.fillStyle;
        this.ctx.fillStyle = this.backgroundColor as string;
        this.ctx.fillRect(0, 0, this._dimPixels.x, this._dimPixels.y);
        this.ctx.fillStyle = tmp;
    }

    stroke(cb: CellBrush): void {
        cb.forEach((cba: CellBrushAtom) => {
            this.fillCell(this.cellByCoords(cba.cellCoords), cba.color);
        });
    }

    fillCell(cell: Cell, color: Color | string): void {
        this.ctx.fillStyle =
            typeof color === "object" ? color.asString() : color;
        this.ctx.fillRect(
            cell.pCoords.x,
            cell.pCoords.y,
            cell.dims.x,
            cell.dims.y
        );
    }

    drawGrid(color: Color | string = "red"): void {
        for (let i = 1; i < this._cellDims.x; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.dims.x, 0);
            this.ctx.strokeStyle = color;
            this.ctx.lineTo(i * this.dims.x, this._dimPixels.y);
            this.ctx.stroke();
        }

        for (let j = 1; j < this._cellDims.y; j++) {
            this.ctx.beginPath();
            this.ctx.strokeStyle = color;
            this.ctx.moveTo(0, j * this.dims.y); // TODO: make cell dim name property more clear!!
            this.ctx.lineTo(this._dimPixels.x, j * this.dims.y);
            this.ctx.stroke();
        }
    }
}

export interface fillCell {
    x: number;
    y: number;
    w: number;
    h: number;
}

type CellBrushAtom = {
    cellCoords: Coords;
    color: Color;
};

type CellBrush = CellBrushAtom[];

type CellStateMap = string[];
