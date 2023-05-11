import {Q, QQ} from "./utils.js"

console.log('hello')

const NUM_CELLS = 200
const SIDE = 800
const CELL_SIDE = Math.floor(SIDE / NUM_CELLS)

const app = Q('#app') as HTMLCanvasElement
app.width = app.height = SIDE

const ctx = app.getContext("2d")
if (!ctx) {
    throw new Error("couldn't get context")
}

for (var i=0; i < NUM_CELLS; i++) {
    let xy = i * CELL_SIDE
    console.log(`filling cell ${xy}, ${xy}`)
    ctx?.fillRect(xy, xy, CELL_SIDE, CELL_SIDE)
}

console.log('goodbye')
