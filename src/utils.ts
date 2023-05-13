export function Q(s: string): Element {
    const res = document.querySelector(s)
    if (!res) {
        throw new Error(`no selector ${s}`)
    }
    return res 
}

export function QQ(s: string): NodeListOf<Element> {
    const res = document.querySelectorAll(s)
    if (!res) {
        throw new Error(`no selector ${s}`)
    }
    return res
}

export const TestFuncs = {
    createDiagonal(ctx: CanvasRenderingContext2D, numCells: number, sideCells: number): void {
        for (var i=0; i < numCells; i++) {
            let xy = i * sideCells
            ctx.fillRect(xy, xy, sideCells, sideCells)
        }
    }
}