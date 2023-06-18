const Q_SITES: Record<string, string> = {
    Qroot: "root.html",
    automata: "automata.html",
    plot: "plot.html",
    blank: "blank.html",
    mando: "mando.html",
    phyzzy: "phys.html",
};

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
    ap: (qt: Q_Tag) => Q_Tag;
    lQ: (eventType: string, cb: EventListener) => Q_Tag;
    appQQ: (...eles: Array<HTMLElement | Q_Tag>) => Q_Tag;
    appQ: (
        name: string,
        textOrOpts?: Q_Opts | string,
        opts?: Q_Opts | undefined
    ) => Q_Tag;
    dappQ: (
        name: string,
        textOrOpts?: Q_Opts | string,
        opts?: Q_Opts | undefined
    ) => Q_Tag;
    txt: (text: string) => Q_Tag;
    clQ: (cb: EventListener) => Q_Tag;
};

type Q_Opts = Record<string, any>;

function Qfactory(ele: Element): Q_Tag {
    const res = ele as Q_Tag;

    res.clQ = function (cb: EventListener): Q_Tag {
        cb.bind(this);
        this.onclick = cb;
        return this;
    };

    res.txt = function (text: string): Q_Tag {
        this.innerText = text;
        return this;
    };

    res.lQ = function (type: string, cb: EventListener): Q_Tag {
        cb.bind(this);
        this.addEventListener(type, cb);
        return this;
    };

    // TODO: consider option to return last element here
    res.appQQ = function (...eles: Array<HTMLElement | Q_Tag>): Q_Tag {
        this.append(...eles);
        return this as Q_Tag;
    };

    res.ap = function (qt: Q_Tag): Q_Tag {
        this.appendChild(qt);
        return this;
    };

    res.appQ = function (
        name: string,
        textOrOpts?: Q_Opts | string,
        opts?: Q_Opts
    ): Q_Tag {
        //@ts-ignore
        this.appendChild(Qtag(name, textOrOpts, opts));
        return this as Q_Tag;
    };

    // TODO: try dapp inside parenthesis and app in the chain
    res.dappQ = function (
        name: string,
        textOrOpts?: Q_Opts | string,
        opts?: Q_Opts
    ): Q_Tag {
        if (!this.lastElementChild) {
            throw new Error("no element to append to!");
        }
        //@ts-ignore
        this.lastElementChild.appendChild(Qtag(name, textOrOpts, opts));
        return this.lastElementChild as Q_Tag;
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

// TODO: Qa, Qp, Qimg, Qdiv
export function Qa(
    href: string,
    text?: string,
    id?: string,
    opts?: Q_Opts
): Q_Tag {
    return Qtag("a", { id, href, innerText: text, ...opts });
}

export function Qdiv(text: string, id?: string, opts?: Q_Opts): Q_Tag {
    return Qtag("div", { id, innerText: text, ...opts });
}

export function Qspan(text: string, id?: string, opts?: Q_Opts): Q_Tag {
    return Qtag("span", { id, innerText: text, ...opts });
}

export function Qp(text: string, id?: string, opts?: Q_Opts): Q_Tag {
    return Qtag("p", { id, innerText: text, ...opts });
}

export function Qbutton(label: string, cb: () => void, id?: string): Q_Tag {
    return Qtag("button", label, { id: id ? id : `${label}-button` }).lQ(
        "click",
        cb
    );
}

// export function Qinput(label: string, cb: () => void, opts?: Q_Opts): Q_Tag {
//     return Qtag("div", `${label}`)
//         .appQ("input", {
//             type: "text",
//             ...opts,
//         })
//         .lQ("input", cb);
// }

export function Qtag(name: string): Q_Tag;
export function Qtag(name: string, text: string): Q_Tag;
export function Qtag(name: string, opts: Q_Opts): Q_Tag;
export function Qtag(name: string, text: string, opts?: Q_Opts): Q_Tag;
export function Qtag(
    name: string,
    textOrOpts?: Q_Opts | string,
    opts?: Q_Opts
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

    return Qfactory(ele);
}

export function initQbar(qfig: Q_Fig): void;
export function initQbar(qtitle: string): void;
export function initQbar(qfigOrQtitle: Q_Fig | string): void {
    const qt =
        typeof qfigOrQtitle === "object" ? qfigOrQtitle.Qtitle : qfigOrQtitle;

    for (let site in Q_SITES) {
        if (site === qt) continue;
        Q("#Qbar").appQ("a", { href: Q_SITES[site] }).dappQ("h1", site);
    }
}

export function initQapp(qfig: Q_Fig): Q_App {
    const cvs = Q("#Qcanvas") as unknown as HTMLCanvasElement;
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
