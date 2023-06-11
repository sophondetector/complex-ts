const Q_SITES: Record<string, string> = {
    root: "root.html",
    automata: "automata.html",
    plot: "plot.html",
    blank: "blank.html",
};

// TODO add make Qele from Element factory function
// TODO Q should return Q eles and Qtages should be able to call Q or QQ on themselves
// TODO add reset to Qapp type
// TODO make Q and QQ return a Qele with the qTagFrom(HTMLElement) factory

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
export function Qbutton(label: string, cb: () => void, id?: string): Qele {
    return Qtag("button", label, { id: id ? id : `${label}-button` }).evQ(
        "click",
        cb
    );
}

type Qele = HTMLElement & {
    evQ: (eventType: string, cb: EventListener) => Qele;
    apQ: (...eles: Array<HTMLElement | Qele>) => Qele;
    // TODO: parQ which returns element parent
    // TODO: clQ, shortcut for evQ("click", () => etc)
};

type Qopts = Record<string, any>;

export function Qtag(name: string): Qele;
export function Qtag(name: string, text: string): Qele;
export function Qtag(name: string, opts: Qopts): Qele;
export function Qtag(name: string, text: string, opts: Qopts): Qele;
export function Qtag(
    name: string,
    textOrOpts?: Qopts | string,
    opts?: Qopts
): Qele {
    const ele = document.createElement(name) as Qele;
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

    ele.evQ = function (type: string, cb: EventListener): Qele {
        cb.bind(this);
        this.addEventListener(type, cb);
        return this;
    };

    ele.apQ = function (...eles: Array<HTMLElement | Qele>): Qele {
        this.append(...eles);
        return this;
    };

    return ele;
}

export function Qfooter(): void {
    for (let site in Q_SITES) {
        Q("#Qfooter").appendChild(
            Qtag("a", { href: Q_SITES[site] }).apQ(Qtag("h2", site))
        );
    }
}

export type Qfig = {
    title: string;
    dims: number[];
    dimsScaled: number[];
    numCells: number;
    background: string;
};

export type Qapp = {
    qvs: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
};

export function initQapp(qfig: Qfig): Qapp {
    const qvs = Q("#Qcanvas") as HTMLCanvasElement;
    const ctx = qvs.getContext("2d") as CanvasRenderingContext2D;

    qvs.style.backgroundColor = qfig.background;
    [qvs.width, qvs.height] = qfig.dims;

    QQ(".title").forEach((n) => (n.textContent = qfig.title));
    Qfooter();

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
        background,
    };
}
