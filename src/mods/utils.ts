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
export function button(label: string, cb: () => void, id?: string): QEle {
    const bEle = Qel("button", {
        text: label,
        id: id ? id : `${label}-button`,
    });
    bEle.evQ("click", cb);
    return bEle;
}

type QEle = HTMLElement & {
    evQ: (eventType: string, cb: EventListener) => QEle;
    apQ: (...eles: Array<HTMLElement | QEle>) => QEle;
    // TODO: parQ which returns element parent
    // TODO: clQ, shortcut for evQ("click", () => etc)
};

type QOpts = Record<string, any>;

export function Qel(name: string): QEle;
export function Qel(name: string, text: string): QEle;
export function Qel(name: string, opts: QOpts): QEle;
export function Qel(name: string, text: string, opts: QOpts): QEle;
export function Qel(
    name: string,
    textOrOpts?: QOpts | string,
    opts?: QOpts
): QEle {
    const ele = document.createElement(name) as QEle;
    switch (typeof textOrOpts) {
        case "string":
            ele.innerText = textOrOpts;
            break;
        case "object":
            opts = textOrOpts;
            break;
    }

    if (typeof opts === "object") {
        for (let k in opts) {
            let v = opts[k];

            if (k === "text") {
                ele.innerText = v;
                continue;
            }

            ele.setAttribute(k, v);
        }
    }

    ele.evQ = function (type: string, cb: EventListener): QEle {
        cb.bind(this);
        this.addEventListener(type, cb);
        return this;
    };

    ele.apQ = function (...eles: Array<HTMLElement | QEle>): QEle {
        this.append(...eles);
        return this;
    };

    return ele;
}

export function makeFooter(): void {
    for (let site in SITES) {
        Q("footer").appendChild(
            Qel("a", { href: SITES[site] }).apQ(Qel("h2", site))
        );
    }
}
