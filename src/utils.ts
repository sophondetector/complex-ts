export function Q(s: string): Element {
    const res = document.querySelector(s);
    if (!res) {
        throw new Error(`no selector ${s}`);
    }
    return res;
}

export function QQ(s: string): NodeListOf<Element> {
    const res = document.querySelectorAll(s);
    if (!res) {
        throw new Error(`no selector ${s}`);
    }
    return res;
}

export function resetCanvas(
    ctx: CanvasRenderingContext2D,
    background: string,
    canvas_size: number
): void {
    const tmp = ctx.fillStyle;
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas_size, canvas_size);
    ctx.fillStyle = tmp;
}
