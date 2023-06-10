import { SITES } from "./sites.js";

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
export function button(
    label: string,
    callback: () => void,
    id?: string
): HTMLButtonElement {
    const bEle = ele("button", {
        text: label,
        id: id ? id : `${label}-button`,
    }) as HTMLButtonElement;
    bEle.addEventListener("click", callback);
    return bEle;
}

export function ele(name: string, opts?: object): HTMLElement {
    const ele = document.createElement(name);

    for (let k in opts) {
        let v = opts[k];

        if (k === "text") {
            ele.innerText = v;
            continue;
        }

        ele.setAttribute(k, v);
    }

    return ele;
}

export function makeFooter(): void {
    for (let site in SITES) {
        const a = ele("a", { href: SITES[site] });
        const h2 = ele("h2", { text: site });
        a.appendChild(h2);
        Q("footer").appendChild(a);
    }
}
