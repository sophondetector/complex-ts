import {Q, QQ} from "./utils.js"

console.log('hello')

const NUM_CELLS = 200
const SIDE = 800
const CELL_SIDE = Math.floor(SIDE / NUM_CELLS)

const app = Q('#app') as HTMLCanvasElement
app.width = app.height = SIDE

const ctx = app.getContext("2d") as CanvasRenderingContext2D

function makeDiagonal(): void {
    for (var i=0; i < NUM_CELLS; i++) {
        let xy = i * CELL_SIDE
        ctx.fillRect(xy, xy, CELL_SIDE, CELL_SIDE)
    }
}

Q('#button').addEventListener('click', () => {
    makeDiagonal()
    console.log('done!')
})

app.addEventListener('click', (e) => {
    const coords = {
        x: e.offsetX,
        y: e.offsetY,
    }
    console.log(coords)
    ctx.fillRect(coords.x, coords.y, CELL_SIDE, CELL_SIDE)
})

console.log('script loaded')
