const Q_SITES: Record<string, string> = {
    root: "root.html",
    automata: "automata.html",
    plot: "plot.html",
    blank: "blank.html",
};

export type Q_Fig = {
    title: string;
    dims: number[];
    dimsScaled: number[];
    numCells: number;
    background: string;
};

export type Q_App = {
    qvs: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
};

type Q_Ele = HTMLElement & {
    evlQ: (eventType: string, cb: EventListener) => Q_Ele;
    apdQ: (...eles: Array<HTMLElement | Q_Ele>) => Q_Ele;
    // TODO: parQ which returns element parent
    // TODO: clkQ, shortcut for evlQ("click", () => etc)
};

type Q_Opts = Record<string, any>;

// TODO add make Q_Ele from Element factory function
// TODO Q should return Q eles and Qtages should be able to call Q or QQ on themselves
// TODO add reset to Q_App type
// TODO make Q and QQ return a Q_Ele with the QtagFrom(HTMLElement) factory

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

// TODO: Qa, Qp, Qimg, Qinput, Qdiv
export function Qbutton(label: string, cb: () => void, id?: string): Q_Ele {
    return Qtag("button", label, { id: id ? id : `${label}-button` }).evlQ(
        "click",
        cb
    );
}
export function Qtag(name: string): Q_Ele;
export function Qtag(name: string, text: string): Q_Ele;
export function Qtag(name: string, opts: Q_Opts): Q_Ele;
export function Qtag(name: string, text: string, opts: Q_Opts): Q_Ele;
export function Qtag(
    name: string,
    textOrOpts?: Q_Opts | string,
    opts?: Q_Opts
): Q_Ele {
    const ele = document.createElement(name) as Q_Ele;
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

    ele.evlQ = function (type: string, cb: EventListener): Q_Ele {
        cb.bind(this);
        this.addEventListener(type, cb);
        return this;
    };

    ele.apdQ = function (...eles: Array<HTMLElement | Q_Ele>): Q_Ele {
        this.append(...eles);
        return this;
    };

    return ele;
}

export function initQfooter(): void {
    for (let site in Q_SITES) {
        Q("#Qfooter").appendChild(
            Qtag("a", { href: Q_SITES[site] }).apdQ(Qtag("h2", site))
        );
    }
}

export function initQapp(qfig: Q_Fig): Q_App {
    const qvs = Q("#Qcanvas") as HTMLCanvasElement;
    const ctx = qvs.getContext("2d") as CanvasRenderingContext2D;

    qvs.style.backgroundColor = qfig.background;
    [qvs.width, qvs.height] = qfig.dims;

    QQ(".title").forEach((n) => (n.textContent = qfig.title));
    initQfooter();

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
): Q_Fig {
    return {
        title,
        dims,
        dimsScaled: dims.map((d) => Math.floor(d / numCells)),
        numCells,
        background,
    };
}
