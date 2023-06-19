const Q_SITES: Record<string, string> = {
    Qroot: "root.html",
    automata: "automata.html",
    plot: "plot.html",
    blank: "blank.html",
    mando: "mando.html",
    phyzzy: "phys.html",
};

type Q_Tag = HTMLElement & {
    lQ: (eventType: string, cb: EventListener) => Q_Tag;
    clQ: (cb: EventListener) => Q_Tag;
    ap: (qt: Q_Tag) => Q_Tag;
    app: (...eles: Array<HTMLElement | Q_Tag>) => Q_Tag;
    txt: (text: string) => Q_Tag;
};

type Q_Opts = Record<string, any>;

function Qfactory(ele: Element): Q_Tag {
    const res = ele as Q_Tag;

    res.lQ = function (type: string, cb: EventListener): Q_Tag {
        cb.bind(this);
        this.addEventListener(type, cb);
        return this;
    };

    res.clQ = function (cb: EventListener): Q_Tag {
        cb.bind(this);
        this.onclick = cb;
        return this;
    };

    res.txt = function (text: string): Q_Tag {
        this.innerText = text;
        return this;
    };

    res.ap = function (qt: Q_Tag): Q_Tag {
        this.appendChild(qt);
        return this;
    };

    res.app = function (...eles: Array<HTMLElement | Q_Tag>): Q_Tag {
        this.append(...eles);
        return this;
    };

    return res;
}

export function Q(s: string): Q_Tag {
    const res = document.querySelector(s);
    if (!res) {
        throw new Error(`no selector ${s}`);
    }
    return Qfactory(res);
}

export function QQ(s: string): Array<Q_Tag> {
    const res = document.querySelectorAll(s);
    if (!res) {
        throw new Error(`no selector ${s}`);
    }
    return Array.from(res).map(Qfactory);
}

// TODO: Qimg, Qinput, Qslider
// TODO: Qdisp(var) => Qp(varName).ap(Qspan(var), id)).lQ(varListener)
export function Qa(
    href: string,
    text?: string,
    id?: string,
    opts?: Q_Opts
): Q_Tag {
    return Qtag("a", { id, href, text, ...opts });
}

export function Qdiv(text?: string, id?: string, opts?: Q_Opts): Q_Tag {
    return Qtag("div", { id, text, ...opts });
}

export function Qspan(text: string, id?: string, opts?: Q_Opts): Q_Tag {
    return Qtag("span", { id, text, ...opts });
}

export function Qp(text: string, id?: string, opts?: Q_Opts): Q_Tag {
    return Qtag("p", { id, text, ...opts });
}

export function Qbutton(label: string, cb: () => void, id?: string): Q_Tag {
    return Qtag("button", { text: label, id: id ? id : `${label}-button` }).lQ(
        "click",
        cb
    );
}

export function Qtag(name: string, opts: Q_Opts = {}): Q_Tag {
    const ele = document.createElement(name);

    for (let k in opts) {
        let v = opts[k];
        if (typeof v === "undefined") continue;

        if (k === "text") {
            ele.innerText = v;
            continue;
        }

        ele.setAttribute(k, v);
    }

    return Qfactory(ele);
}

// TODO: Qcanvas
// TODO: Qbar
// TODO: Qroot
// TODO: Qtrolls

export function getCtx(): CanvasRenderingContext2D {
    return Q("#Qcanvas").getContext("2d");
}

export interface Q_Fig {
    qtitle: string;
    background: string;
    dims: number[];
}

export function initQbar(qtitle: string): void {
    const Qbar = Q("#Qbar");
    for (let site in Q_SITES) {
        if (site === qtitle) continue;
        Qbar.ap(Qa(Q_SITES[site]).ap(Qtag("h1", { text: site })));
    }
}

export function initQtitles(qtitle: string): void {
    QQ(".Qtitle").forEach((e) => e.txt(qtitle));
}

export function initQcanvas(background: string, dims: number[]): void {
    const cvs = Q("#Qcanvas") as unknown as HTMLCanvasElement;
    [cvs.width, cvs.height] = dims;
    cvs.style.backgroundColor = background;
}

export function initQ(opts: Q_Fig): void {
    const { qtitle, background, dims } = opts;
    initQtitles(qtitle);
    initQbar(qtitle);
    initQcanvas(background, dims);
}

// TODO: add default exports
// TODO: learn variadic arguments
