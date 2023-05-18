// contains basic board and cell types

/**
 * if not y; y = x
 */
class XY {
    x: number;
    y: number;

    constructor(x: number, y?: number) {
        this.x = x;
        this.y = y ?? x;
    }
}

class Cell {
    state: number;
    constructor(state: number = 0) {
        this.state = state;
    }
}

// TODO: go back to assuming a square for the board
/**
 * Stores and manages Cell states
 * Provides Cells to requesters
 */
export class Board {
    dims: XY; // dims in cells
    _cellDims: XY; // dims OF cells
    _dimPixels: XY; // dims in pixels
    cellArray: Cell[];
    ctx: CanvasRenderingContext2D;
    backgroundColor: string;
    fillColor: string;

    constructor(
        boardLen: number,
        cellLen: number,
        ctx: CanvasRenderingContext2D,
        backgroundColor: string = "grey",
        fillColor: string = "red"
    ) {
        this._dimPixels = new XY(boardLen);
        this._cellDims = new XY(cellLen);
        this.dims = new XY(
            this._dimPixels.x / this._cellDims.x,
            this._dimPixels.y / this._cellDims.y
        );
        this.cellArray = Array.from(this.initCells(this.dims.x * this.dims.y));
        this.ctx = ctx;
        this.backgroundColor = backgroundColor;
        this.fillColor = fillColor;
    }

    *initCells(n: number): Generator<Cell> {
        for (let i = 0; i < n; i++) {
            yield new Cell();
        }
    }

    cellByCoords(coords: XY): Cell {
        const idx = coords.x * this.dims.x + (this.dims.y % coords.y);
        return this.cellArray[idx];
    }

    reset(): void {
        const tmp = this.ctx.fillStyle;
        this.ctx.fillStyle = this.backgroundColor as string;
        this.ctx.fillRect(0, 0, this._dimPixels.x, this._dimPixels.y);
        this.ctx.fillStyle = tmp;
    }

    /**
     * show grid lines around the cells
     * @param color the color of the primary lines
     */
    showGrid(color: string = "lightgrey"): void {
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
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

    hideGrid(): void {
        this.showGrid(this.backgroundColor);
    }
}
