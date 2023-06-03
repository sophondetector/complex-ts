import { drawLine, Coord } from "./drawing.js";

// TODO convert Cell to interface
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

// TODO convert Board to interface
// TODO implement BoardOpts interface
// TODO abstract Board and Canvas Board from eachother
export class Board {
    ctx: CanvasRenderingContext2D;
    res: Array<number>;
    num: number;
    cRes: Array<number>;
    cellFill: string | CanvasGradient;
    gridColor: string | CanvasGradient;
    gridMargin: boolean;
    bgFill: string | CanvasGradient;
    lineWidth: number;
    gridOn: boolean;
    cellArray: Cell[];

    /**
     * A square shaped HTML canvas which can be divided into some number of cells
     *
     * @param ctx the html canvas context
     * @param res the side len of the Board measured in pixels
     * @param num this side len of the Board measured in cells
     * @param cellFill the default cell fill color
     * @param gridColor the color of the grid
     * @param gridMargin whether or not to add a margin to the cells
     * @param bgFill the default cell background color
     * @param lineWidth default lineWidth
     * @param gridMargin default false
     */
    constructor(
        ctx: CanvasRenderingContext2D,
        res: Array<number>,
        num: number,
        cellFill: string | CanvasGradient = "red",
        gridColor: string | CanvasGradient = "lightgrey",
        bgFill: string | CanvasGradient = "grey",
        lineWidth: number = 2,
        gridMargin: boolean = false,
        gridOn: boolean = false
    ) {
        this.ctx = ctx;

        this.cellFill = cellFill;
        this.bgFill = bgFill;
        this.gridColor = gridColor;
        this.lineWidth = lineWidth;
        this.gridMargin = gridMargin;

        this.res = res;
        this.num = num;
        this.cRes = [
            Math.floor(this.res[0] / this.num),
            Math.floor(this.res[1] / this.num),
        ];

        this.cellArray = Array.from(this._initCells());
        this.gridOn = gridOn;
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
    private _coordsFromPixels(pixelCoords: Coord): Coord {
        return {
            x: Math.floor(pixelCoords.x / this.cRes[0]),
            y: Math.floor(pixelCoords.y / this.cRes[1]),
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
        this.ctx.fillStyle = this.bgFill;
        this.ctx.fillRect(0, 0, this.res[0], this.res[1]);
    }

    toggleGrid(): void {
        this.gridOn = !this.gridOn;
        const gridStroke = this.gridOn ? this.gridColor : this.bgFill;

        for (let i = 1; i < this.num; i++) {
            drawLine(
                this.ctx,
                { x: i * this.cRes[0], y: 0 },
                { x: i * this.cRes[0], y: this.res[1] },
                gridStroke,
                this.lineWidth * 2
            );

            drawLine(
                this.ctx,
                { x: 0, y: i * this.cRes[1] },
                { x: this.res[0], y: i * this.cRes[1] },
                gridStroke,
                this.lineWidth * 2
            );
        }
    }

    fillCellPx(pixelCoords: Coord, color?: string): void {
        const cellCoords = this._coordsFromPixels(pixelCoords);
        this.fillCell(cellCoords, color);
    }

    fillCell(coords: Coord, color?: string): void {
        console.log(`filling cell <${coords.x}, ${coords.y}>`);

        this.ctx.fillStyle = color ? color : this.cellFill;

        var x = coords.x * this.cRes[0];
        var y = coords.y * this.cRes[1];
        // var s = this.cRes;
        if (this.gridMargin) {
            const margin = this.lineWidth;
            x += margin;
            y += margin;
            // s -= this.lineWidth * 2;
        }

        this.ctx.fillRect(x, y, this.cRes[0], this.cRes[1]);

        this.ctx.fillStyle = this.cellFill;
    }
}
