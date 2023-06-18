import { Qspan, Q, Qp, Qbutton, getQfig, initQapp } from "./mods/Qtils.js";
import { circle } from "./mods/drawing.js";

const TITLE = "phyzzy";
const Q_FIG = getQfig(TITLE, [1500, 900], 8, "white");
const Q_APP = initQapp(Q_FIG);

const { ctx } = Q_APP;
const { dims, background } = Q_FIG;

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
        y: dims[1] / 2,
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

const toggleAnim = (val?: boolean) => {
    ANIM = typeof val === "boolean" ? val : !ANIM;
    Q("#ANIMd").innerHTML = `${ANIM ? "ON" : "OFF"}`;
    if (ANIM) {
        anim();
    }
};

const resetCanvas = () => {
    const tmp = ctx.fillStyle;
    ctx.fillStyle = background;
    //@ts-ignore
    ctx.fillRect(0, 0, ...dims);
    ctx.fillStyle = tmp;
};

var COUNT = 0;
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

Q("#Qtrolls").append(
    Qbutton("ANIMATION", toggleAnim, "ANIMb"),

    Qp("ON/OFF: ", onOff(ANIM)).ap(Qspan(onOff(ANIM), "ANIMd")),

    Qp("V: ").ap(Qspan(C.printV(), "Vd")),

    Qp("POS: ").ap(Qspan(C.printPOS(), "POSd")),

    Qp("COUNT: ").ap(Qspan(`${COUNT}`, "COUNTd"))
);

window.addEventListener("load", anim);
