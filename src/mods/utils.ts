import { SITES } from "./sites.js";

// TODO add make QEle from Element factory function
// TODO Q should return Q eles and Qeles should be able to call Q or QQ on themselves
// TODO add reset to Qapp type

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

// TODO remove this from codebase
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

// TODO: a, p, img, input, div
export function button(label: string, cb: () => void, id?: string): QEle {
    return Qel("button", label, { id: id ? id : `${label}-button` }).evQ(
        "click",
        cb
    );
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

export type Qfig = {
    title: string;
    dims: number[];
    dimsScaled: number[];
    numCells: number;
    delta: number;
    background: string;
};

export type Qapp = {
    qvs: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
};

export function initQapp(qfig: Qfig): Qapp {
    const qvs = Q("#app") as HTMLCanvasElement;
    const ctx = qvs.getContext("2d") as CanvasRenderingContext2D;

    qvs.style.backgroundColor = qfig.background;
    [qvs.width, qvs.height] = qfig.dims;

    QQ(".title").forEach((n) => (n.textContent = qfig.title));
    makeFooter();

    return {
        qvs,
        ctx,
    };
}

export function getQfig(
    title: string,
    dims: number[],
    numCells: number,
    background: string
): Qfig {
    return {
        title,
        dims,
        dimsScaled: dims.map((d) => Math.floor(d / numCells)),
        numCells,
        delta: Math.floor(255 / numCells),
        background,
    };
}
