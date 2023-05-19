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

/**
 * Stores and manages Cell states
 * Provides Cells to requesters
 */
export class Board {
    ctx: CanvasRenderingContext2D;
    res: number;
    num: number;
    cRes: number;
    fillColor: string;
    backgroundColor: string;
    gridColor: string;
    cellArray: Cell[];

    constructor(
        ctx: CanvasRenderingContext2D,
        res: number = 1000,
        num: number = 10,
        fillColor: string = "red",
        backgroundColor: string = "grey",
        gridColor: string = "lightgrey"
    ) {
        this.ctx = ctx;

        this.fillColor = fillColor;
        this.backgroundColor = backgroundColor;
        this.gridColor = gridColor;

        this.res = res;
        this.num = num;
        this.cRes = Math.floor(this.res / this.num);

        this.cellArray = Array.from(this.initCells(this.num));
    }

    *initCells(n: number): Generator<Cell> {
        for (let i = 0; i < n; i++) {
            yield new Cell();
        }
    }

    cellByCoords(coords: XY): Cell {
        const idx = coords.x * this.num + (this.num % coords.y);
        return this.cellArray[idx];
    }

    reset(): void {
        const tmp = this.ctx.fillStyle;
        this.ctx.fillStyle = this.backgroundColor as string;
        this.ctx.fillRect(0, 0, this.res, this.res);
        this.ctx.fillStyle = tmp;
    }

    /**
     * show grid lines around the cells
     * @param color the color of the primary lines
     */
    showGrid(color?: string): void {
        this.ctx.strokeStyle = color || this.gridColor;
        this.ctx.lineWidth = 2;
        for (let i = 1; i < this.num; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.cRes, 0);
            this.ctx.lineTo(i * this.cRes, this.res);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.cRes);
            this.ctx.lineTo(this.res, i * this.cRes);
            this.ctx.stroke();
        }
    }

    hideGrid(): void {
        this.showGrid(this.backgroundColor);
    }
}
