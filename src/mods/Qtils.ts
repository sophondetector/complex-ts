const Q_SITES: Record<string, string> = {
    root: "root.html",
    automata: "automata.html",
    plot: "plot.html",
    blank: "blank.html",
    mando: "mando.html",
};

// type Dims = {
//     x: number,
//     y: number
// }

// TODO refac to function(interface Q_Fig) => Q_App
export type Q_Fig = {
    Qtitle: string;
    dims: number[];
    cellDims: number[];
    cellsPerSide: number; // TODO => number[]
    background: string;
};

export type Q_App = {
    cvs: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
};

type Q_Tag = HTMLElement & {
    evlQ: (eventType: string, cb: EventListener) => Q_Tag;
    appQQ: (...eles: Array<HTMLElement | Q_Tag>) => Q_Tag;
    appQ: (
        name: string,
        textOrOpts?: QtOpts | string,
        opts?: QtOpts | undefined
    ) => Q_Tag;
    // TODO: parQ which returns element parent
    // TODO: clkQ, shortcut for evlQ("click", () => etc)
};

type QtOpts = Record<string, any>;

// TODO make Q and QQ return a Q_Tag with the QtagFrom(HTMLElement) factory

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

// TODO: Qa, Qp, Qimg, Qinp, Qdiv
export function Qbtn(label: string, cb: () => void, id?: string): Q_Tag {
    return Qtag("button", label, { id: id ? id : `${label}-button` }).evlQ(
        "click",
        cb
    );
}

export function Qtag(name: string): Q_Tag;
export function Qtag(name: string, text: string): Q_Tag;
export function Qtag(name: string, opts: QtOpts): Q_Tag;
export function Qtag(name: string, text: string, opts: QtOpts): Q_Tag;
export function Qtag(
    name: string,
    textOrOpts?: QtOpts | string,
    opts?: QtOpts
): Q_Tag {
    const ele = document.createElement(name) as Q_Tag;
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

    ele.evlQ = function (type: string, cb: EventListener): Q_Tag {
        cb.bind(this);
        this.addEventListener(type, cb);
        return this;
    };

    ele.appQQ = function (...eles: Array<HTMLElement | Q_Tag>): Q_Tag {
        this.append(...eles);
        return this;
    };

    ele.appQ = function (
        name: string,
        textOrOpts?: QtOpts | string,
        opts?: QtOpts
    ): Q_Tag {
        //@ts-ignore
        this.appendChild(Qtag(name, textOrOpts, opts));
        return this;
    };

    return ele;
}

export function initQbar(qfig: Q_Fig): void {
    for (let site in Q_SITES) {
        if (site === qfig.Qtitle) {
            continue;
        }
        Q("#Qbar").appendChild(
            Qtag("a", { href: Q_SITES[site] }).appQQ(Qtag("h1", site))
        );
    }
}

export function initQapp(qfig: Q_Fig): Q_App {
    const cvs = Q("#Qcanvas") as HTMLCanvasElement;
    const ctx = cvs.getContext("2d") as CanvasRenderingContext2D;

    cvs.style.backgroundColor = qfig.background;
    [cvs.width, cvs.height] = qfig.dims;

    //@ts-ignore
    QQ(".Qtitle").forEach((n) => (n.innerText = qfig.Qtitle));
    initQbar(qfig);

    return {
        cvs,
        ctx,
    };
}

export function getQfig(
    Qtitle: string,
    dims: number[],
    cellsPerSide: number,
    background: string
): Q_Fig {
    return {
        Qtitle,
        dims,
        cellDims: dims.map((d) => Math.floor(d / cellsPerSide)),
        cellsPerSide,
        background,
    };
}
