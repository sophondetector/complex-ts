import {Q, QQ, TestFuncs} from "./utils.js"

console.log('hello')

const NUM_CELLS = 200
const SIDE_PIXELS = 800
const SIDE_CELLS = Math.floor(SIDE_PIXELS / NUM_CELLS)

class Cell {
    x: number
    y: number
    state: number

    constructor(x: number, y: number, state: number = 0) {
        this.x  = x
        this.y  = y
        this.state  = state
    }
}

class Board {
    dims: { x: number, y: number }
    array: Cell[]

    getCell(x: number, y: number): Cell {
        const idx = (x * this.dims.x) + (this.dims.y % y)
        return this.array[idx]
    }
    
    constructor(dims: {x: number, y: number}, iterator: Generator<Cell>) {
        this.dims = dims
        this.array = Array.from(iterator)
    }
}

const app = Q('#app') as HTMLCanvasElement
app.width = app.height = SIDE_PIXELS
const ctx = app.getContext("2d") as CanvasRenderingContext2D

Q('#button').addEventListener('click', () => {
    TestFuncs.createDiagonal(ctx, NUM_CELLS, SIDE_CELLS)
})

app.addEventListener('click', (e) => {
    ctx.fillRect(e.offsetX, e.offsetY, SIDE_CELLS, SIDE_CELLS)
})

console.log('script loaded')
