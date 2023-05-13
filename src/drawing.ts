export function drawDiagonal(
    ctx: CanvasRenderingContext2D,
    numCells: number,
    sideCells: number
): void {
    for (var i = 0; i < numCells; i++) {
        let xy = i * sideCells;
        ctx.fillRect(xy, xy, sideCells, sideCells);
    }
}
