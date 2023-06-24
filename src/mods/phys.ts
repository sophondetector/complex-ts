import { circle } from "./drawing.js";

const IDS: Array<number | string> = [];
var ID_NUM = 1;

export interface Bounds {
    top: number;
    bot: number;
    left: number;
    right: number;
}

function pushId(id: string | number): void {
    if (IDS.includes(id)) {
        throw new Error(`dupe id: ${id}`);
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
    v0: vec;
    ke: number;
    r: number;
    pos: vec;
    pos0: vec;
    m: number;
    id: number | string;
    collision: boolean;
    printVmag(): string;
    printId(): string;
    printV(): string;
    printPos(): string;
    printKe(): string;
    printM(): string;
    uPos(): void;
    uVel(x: number, y: number): void;
    uKe(): void;
    update(): void;
    draw(
        ctx: CanvasRenderingContext2D,
        strokeStyle?: string,
        fillStyle?: string
    ): void;
    boundsCheck(b: Bounds): void;
    reset(): void;
    collide(o: Obj): void;
    getTheta(): number;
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
        collision: false,

        printId: function () {
            return `${this.id}`;
        },

        printV: function () {
            return `x: ${this.v.x.toFixed(2)} m/s\ty: ${this.v.y.toFixed(
                2
            )} m/s`;
        },

        printVmag: function () {
            return `${this.v.h.toFixed(2)}`;
        },

        printPos: function () {
            return `x: ${this.pos.x.toFixed(2)}\ty: ${this.pos.y.toFixed(2)}`;
        },

        printKe: function () {
            return `${this.ke.toFixed(2)}J`;
        },

        printM: function () {
            return `${this.m.toFixed(2)}Kg`;
        },

        uKe(): void {
            this.ke = 0.5 * this.m * this.v.h * this.v.h;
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

        draw: function (
            ctx: CanvasRenderingContext2D,
            strokeStyle = "black",
            fillStyle = "black"
        ) {
            circle(ctx, this.r, this.pos.x, this.pos.y, strokeStyle, fillStyle);
        },

        boundsCheck: function (b: Bounds) {
            if (this.pos.x < b.left) this.pos.x = b.right - 1;
            if (this.pos.x > b.right) this.pos.x = b.left + 1;
            if (this.pos.y < b.top) this.pos.y = b.bot;
            if (this.pos.y > b.bot) this.pos.y = b.top;
        },

        reset: function () {
            this.pos = this.pos0;
            this.v = this.v0;
        },

        collide: function (o: Obj): void {
            const v: vec = VecFac(this.pos.x - o.pos.x, this.pos.y - o.pos.y);
            if (!(this.r + o.r >= v.h)) return;

            this.collision = true;
            o.collision = true;
        },

        getTheta: function (): number {
            return Math.atan(this.v.y / this.v.x);
        },
    };
}
