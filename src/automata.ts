export interface StateDef {
    color: string;
    name: string;
}

export type StateMap = StateDef[];

// export const golStateMap: StateMap = [
//     { color: BACKGROUND, name: "DEAD" },
//     { color: FILL, name: "ALIVE" },
// ];

export class Cell {
    x: number;
    y: number;
    side: number;
    state: number;

    constructor(x: number, y: number, side: number, state: number = 0) {
        this.x = x;
        this.y = y;
        this.side = side;
        this.state = state;
    }
}

export class AutomataBoard {
    dims: { x: number; y: number };
    array: Cell[];
    stateMap: StateDef[];

    getCell(x: number, y: number): Cell {
        const idx = x * this.dims.x + (this.dims.y % y);
        return this.array[idx];
    }

    drawBoard(ctx: CanvasRenderingContext2D): void {
        this.array.forEach((c) => {
            ctx.fillStyle = this.stateMap[c.state].color;
            throw new Error("drawBoard not implemented");
        });
    }

    constructor(
        dims: { x: number; y: number },
        iterator: Generator<Cell>,
        stateMap: StateDef[]
    ) {
        this.dims = dims;
        this.array = Array.from(iterator);
        this.stateMap = stateMap;
    }
}
