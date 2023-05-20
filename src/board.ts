// contains basic board and cell types

class XY {
    x: number;
    y: number;

    /**
     * your classic xy vector; if y is not given assumed to = x
     * @param x x dimension
     * @param y y dimension
     */
    constructor(x: number, y?: number) {
        this.x = x;
        this.y = y ?? x;
    }
}

class Cell {
    state: number;
    loc: XY;

    constructor(coords: XY, state: number = 0) {
        this.state = state;
        this.loc = coords;
    }

    setState(newState: number) {
        console.log(`changing state from ${this.state} -> ${newState}`);
        this.state = newState;
    }

    fill(ctx: CanvasRenderingContext2D, side: number, color: string) {
        console.log(`filling cell <${this.loc.x}, ${this.loc.y}>`);
        const tmp = ctx.fillStyle;
        ctx.fillStyle = color;
        ctx.fillRect(this.loc.x * side, this.loc.y * side, side, side);
        ctx.fillStyle = tmp;
    }
}

export class Board {
    ctx: CanvasRenderingContext2D;
    res: number;
    num: number;
    cRes: number;
    fillColor: string;
    gridColor: string;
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
     */
    constructor(
        ctx: CanvasRenderingContext2D,
        res: number = 1000,
        num: number = 10,
        fillColor: string = "red",
        gridColor: string = "lightgrey",
        backgroundColor: string = "grey",
        lineWidth: number = 2
    ) {
        this.ctx = ctx;

        this.fillColor = fillColor;
        this.backgroundColor = backgroundColor;
        this.gridColor = gridColor;
        this.lineWidth = lineWidth;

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
     * @returns and XY rep of the cells whole number cell coordinates
     */
    _coordsFromPixels(pixelCoords: XY): XY {
        return {
            x: Math.floor(pixelCoords.x / this.cRes),
            y: Math.floor(pixelCoords.y / this.cRes),
        };
    }

    cellByPixels(pixelCoords: XY): Cell {
        const cellCoords = this._coordsFromPixels(pixelCoords);
        return this.cellByCoords(cellCoords);
    }

    cellByCoords(coords: XY): Cell {
        const idx = coords.x * this.num + (this.num % coords.y);
        return this.cellArray[idx];
    }

    reset(): void {
        const tmp = this.ctx.fillStyle;
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.res, this.res);
        this.ctx.fillStyle = tmp;
    }

    _drawLine(start: XY, end: XY, color?: string, width?: number): void {
        this.ctx.strokeStyle = color || this.gridColor;
        this.ctx.lineWidth = width || this.lineWidth;

        this.ctx.beginPath();
        this.ctx.moveTo(start.x, start.y);
        this.ctx.lineTo(end.x, end.y);
        this.ctx.stroke();
    }

    /**
     * show grid lines around the cells
     * @param color the color of the primary lines
     */
    showGrid(color?: string, lineWidth?: number): void {
        for (let i = 1; i < this.num; i++) {
            this._drawLine(
                { x: i * this.cRes, y: 0 },
                { x: i * this.cRes, y: this.res },
                color || this.gridColor,
                lineWidth || this.lineWidth
            );

            this._drawLine(
                { x: 0, y: i * this.cRes },
                { x: this.res, y: i * this.cRes },
                color || this.gridColor,
                lineWidth || this.lineWidth
            );
        }
    }

    hideGrid(): void {
        this.showGrid(this.backgroundColor);
    }

    fillAtPixels(pixelCoords: XY, color?: string): void {
        const cellCoords = this._coordsFromPixels(pixelCoords);
        this.fillAtCoords(cellCoords, color);
    }

    fillAtCoords(coords: XY, color?: string): void {
        this.cellByCoords(coords).fill(
            this.ctx,
            this.cRes,
            color || this.fillColor
        );
    }
}
