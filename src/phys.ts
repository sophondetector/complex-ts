import {
    Qspan,
    Q,
    Qp,
    Qbutton,
    initQbar,
    initQtitles,
    initQcanvas,
    getCtx,
} from "./mods/Qtils.js";
import { circle } from "./mods/drawing.js";

const TITLE = "phyzzy";
const BACKGROUND = "white";
const DIMS = [1500, 900];
const ctx = getCtx();

initQcanvas(BACKGROUND, DIMS);
initQtitles(TITLE);
initQbar(TITLE);

var COUNT = 0;
var ANIM = true;
var R = 10;

const C = {
    V: {
        x: 3,
        y: 0,
    },
    KE: 0,
    R: 10,
    POS: {
        x: R,
        y: DIMS[1] / 2,
    },

    printV: function () {
        return `x: ${this.V.x}\ty: ${this.V.y}`;
    },

    printPOS: function () {
        return `x: ${this.POS.x}\ty: ${this.POS.y}`;
    },

    uPos: function (): void {
        const pnew = { x: this.V.x + this.POS.x, y: this.V.y + this.POS.y };
        this.POS = pnew;
    },

    uVel: function (x: number, y: number): void {
        this.V = { x, y };
    },

    update: function (): void {
        this.uPos();
    },

    draw: function (ctx: CanvasRenderingContext2D) {
        circle(ctx, this.R, this.POS.x, this.POS.y);
    },
};

const resetCanvas = () => {
    const tmp = ctx.fillStyle;
    ctx.fillStyle = BACKGROUND;
    //@ts-ignore
    ctx.fillRect(0, 0, ...DIMS);
    ctx.fillStyle = tmp;
};

function anim() {
    if (!ANIM) return;

    resetCanvas();
    C.update();
    C.draw(ctx);

    Q("#Vd").txt(C.printV());
    Q("#POSd").txt(C.printPOS());

    COUNT++;
    Q("#COUNTd").txt(`${COUNT}`);

    requestAnimationFrame(anim);
}

const onOff = (b: boolean) => {
    return `${b ? "ON" : "OFF"}`;
};

const toggleAnim = (val?: boolean) => {
    ANIM = typeof val === "boolean" ? val : !ANIM;
    Q("#ANIMd").innerHTML = `${ANIM ? "ON" : "OFF"}`;
    if (ANIM) {
        anim();
    }
};

Q("#Qtrolls").app(
    Qbutton("ANIMATION", toggleAnim, "ANIMb"),

    Qp("ON/OFF: ").ap(Qspan(onOff(ANIM), "ANIMd")),

    Qp("V: ").ap(Qspan(C.printV(), "Vd")),

    Qp("POS: ").ap(Qspan(C.printPOS(), "POSd")),

    Qp("COUNT: ").ap(Qspan(`${COUNT}`, "COUNTd"))
);

window.addEventListener("load", anim);
