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
    canvasSize: number
): void {
    const tmp = ctx.fillStyle;
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.fillStyle = tmp;
}

/** if altId not passed, id prop defaults to label */
export function createPanelButton(
    label: string,
    callback: () => void,
    altId?: string,
    parentSelector: string = "#control-panel"
): void {
    const bEle = document.createElement("button");
    bEle.textContent = label;
    bEle.id = altId ? altId : `${label}-button`;

    Q(parentSelector).appendChild(bEle);

    bEle.addEventListener("click", callback);
}

export function makeEle(name: string, opts: object) {
    const ele = document.createElement(name);

    for (let k in opts) {
        let v = opts[k];

        if (k === "innerText") {
            ele.innerText = v;
            continue;
        }

        ele.setAttribute(k, v);
    }

    return ele;
}
