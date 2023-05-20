import { Coord } from "./complex.js";
import { drawLine } from "./drawing.js";

// contains basic board and cell types
class Cell {
    state: number;
    coords: Coord;

    constructor(coords: Coord, state: number = 0) {
        this.state = state;
        this.coords = coords;
    }

    setState(newState: number) {
        console.log(`changing state from ${this.state} -> ${newState}`);
        this.state = newState;
    }
}

export class Board {
    ctx: CanvasRenderingContext2D;
    res: number;
    num: number;
    cRes: number;
    fillColor: string;
    gridColor: string;
    gridMargin: boolean;
    backgroundColor: string;
    cellArray: Cell[];
    lineWidth: number;

    /**
     * A square shaped HTML canvas which can be divided into some number of cells
     *
     * @param ctx the html canvas context
     * @param res the side len of the Board measured in pixels
     * @param num this side len of the Board measured in cells
     * @param fillColor the default cell fill color
     * @param gridColor the color of the grid
     * @param backgroundColor the default cell background color
     * @param lineWidth default lineWidth
     * @param gridMargin default false
     */
    constructor(
        ctx: CanvasRenderingContext2D,
        res: number,
        num: number,
        fillColor: string = "red",
        gridColor: string = "lightgrey",
        backgroundColor: string = "grey",
        lineWidth: number = 2,
        gridMargin: boolean = false
    ) {
        this.ctx = ctx;

        this.fillColor = fillColor;
        this.backgroundColor = backgroundColor;
        this.gridColor = gridColor;
        this.lineWidth = lineWidth;
        this.gridMargin = gridMargin;

        this.res = res;
        this.num = num;
        this.cRes = Math.floor(this.res / this.num);

        this.cellArray = Array.from(this._initCells());
    }

    *_initCells(): Generator<Cell> {
        for (let j = 0; j < this.num; j++) {
            for (let i = 0; i < this.num; i++) {
                yield new Cell({ x: i, y: j });
            }
        }
    }

    /**
     *
     * @param pixelCoords the coordinate pixels that point to some cell
     * @returns Coord rep of the cells whole number cell coordinates
     */
    _coordsFromPixels(pixelCoords: Coord): Coord {
        return {
            x: Math.floor(pixelCoords.x / this.cRes),
            y: Math.floor(pixelCoords.y / this.cRes),
        };
    }

    cellByPixels(pixelCoords: Coord): Cell {
        const cellCoords = this._coordsFromPixels(pixelCoords);
        return this.cellByCoords(cellCoords);
    }

    cellByCoords(coords: Coord): Cell {
        const idx = coords.x * this.num + (this.num % coords.y);
        return this.cellArray[idx];
    }

    reset(): void {
        const tmp = this.ctx.fillStyle;
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.res, this.res);
        this.ctx.fillStyle = tmp;
    }

    /**
     * show grid lines around the cells
     * @param color the color of the primary lines
     */
    showGrid(color?: string, lineWidth?: number): void {
        for (let i = 1; i < this.num; i++) {
            drawLine(
                this.ctx,
                { x: i * this.cRes, y: 0 },
                { x: i * this.cRes, y: this.res },
                color || this.gridColor,
                lineWidth || this.lineWidth
            );

            drawLine(
                this.ctx,
                { x: 0, y: i * this.cRes },
                { x: this.res, y: i * this.cRes },
                color || this.gridColor,
                lineWidth || this.lineWidth
            );
        }
    }

    // TODO: hideGrid no work at high resolution
    hideGrid(): void {
        this.showGrid(this.backgroundColor, this.lineWidth);
    }

    fillCellPx(pixelCoords: Coord, color?: string): void {
        const cellCoords = this._coordsFromPixels(pixelCoords);
        this.fillCell(cellCoords, color);
    }

    fillCell(coords: Coord, color?: string): void {
        console.log(`filling cell <${coords.x}, ${coords.y}>`);

        const tmp = this.ctx.fillStyle;
        this.ctx.fillStyle = color || this.fillColor;

        var x = coords.x * this.cRes;
        var y = coords.y * this.cRes;
        var s = this.cRes;
        if (this.gridMargin) {
            const margin = this.lineWidth / 2;
            x += margin;
            y += margin;
            s -= this.lineWidth;
        }

        this.ctx.fillRect(x, y, s, s);

        this.ctx.fillStyle = tmp;
    }
}
