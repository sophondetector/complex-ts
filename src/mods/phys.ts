import { circle } from "./drawing.js";

const IDS: Array<number | string> = [];
var ID_NUM = 1;

function pushId(id: string | number): void {
    if (IDS.includes(id)) {
        throw new Error("dupe id");
    }
    IDS.push(id);
}

function newId(): number {
    const tmp = ID_NUM;
    pushId(ID_NUM);
    ID_NUM++;
    return tmp;
}

export interface vec {
    x: number;
    y: number;
    h: number;
}

export function VecFac(x: number, y: number): vec {
    return {
        x: x,
        y: y,
        h: Math.sqrt(x ** 2 + y ** 2),
    };
}

export interface Obj {
    v: vec;
    ke: number;
    r: number;
    pos: vec;
    m: number;
    id: number | string;
    v0: vec;
    pos0: vec;
    printId(): string;
    printV(): string;
    printPos(): string;
    uPos(): void;
    uVel(x: number, y: number): void;
    uKe(): void;
    update(): void;
    draw(ctx: CanvasRenderingContext2D): void;
}

export interface ObjInput {
    v: {
        x: number;
        y: number;
    };
    pos: {
        x: number;
        y: number;
    };
    r: number;
    m: number;
    id?: number | string;
}

function getKe(v: vec, m: number): number {
    return 0.5 * m * v.h * v.h;
}

export function ObjFac(opts: ObjInput): Obj {
    if (opts.id) {
        pushId(opts.id);
    } else {
        opts.id = newId();
    }

    const v0 = VecFac(opts.v.x, opts.v.y);
    const pos0 = VecFac(opts.pos.x, opts.pos.y);

    return {
        r: opts.r,
        m: opts.m,
        v: v0,
        pos: pos0,
        ke: getKe(VecFac(opts.v.x, opts.v.y), opts.m),
        id: opts.id,
        v0,
        pos0,

        uKe(): void {
            this.ke = 0.5 * this.m * this.v.h * this.v.h;
        },

        printId: function () {
            return `${this.id}`;
        },

        printV: function () {
            return `x: ${this.v.x}\ty: ${this.v.y}`;
        },

        printPos: function () {
            return `x: ${this.pos.x}\ty: ${this.pos.y}`;
        },

        uPos: function (): void {
            this.pos = VecFac(this.v.x + this.pos.x, this.v.y + this.pos.y);
        },

        uVel: function (x: number, y: number): void {
            this.v = VecFac(x, y);
        },

        update: function (): void {
            this.uPos();
        },

        draw: function (ctx: CanvasRenderingContext2D) {
            circle(ctx, this.r, this.pos.x, this.pos.y);
        },
    };
}
