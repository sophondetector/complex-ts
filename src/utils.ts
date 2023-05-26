export function Q(s: string): Element {
    const res = document.querySelector(s);
    if (!res) {
        throw new Error(`no selector ${s}`);
    }
    return res;
}

export function QQ(s: string): Array<Element> {
    const res = document.querySelectorAll(s);
    if (!res) {
        throw new Error(`no selector ${s}`);
    }
    return Array.from(res);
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

/** if alt_id not passed, id prop defaults to label */
export function createPanelButton(
    label: string,
    callback: () => void,
    alt_id?: string,
    parentSelector: string = "#control-panel"
): void {
    const bEle = document.createElement("button");
    bEle.textContent = label;
    bEle.id = alt_id ? alt_id : `${label}-button`;

    Q(parentSelector).appendChild(bEle);

    bEle.addEventListener("click", callback);
}
