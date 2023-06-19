import {
    Qspan,
    Q,
    Qp,
    Qdiv,
    Qbutton,
    initQbar,
    initQtitles,
    initQcanvas,
    getCtx,
} from "./mods/Qtils.js";

import { VecFac, ObjFac } from "./mods/phys.js";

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
// var V = 10;

const C = ObjFac({
    v: { x: 4, y: 0 },
    r: R,
    m: 1,
    pos: VecFac(0, DIMS[0] / 2),
    id: "C",
});

const D = ObjFac({
    v: { x: 5, y: 0 },
    r: R,
    m: 1,
    pos: VecFac(0, DIMS[0] / 2),
    id: "D",
});

const allObjs = [C, D];
var DISPLAY_OBJ = allObjs[0];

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
    allObjs.forEach((o) => {
        o.update();
        o.draw(ctx);
    });

    Q("#Vd").txt(DISPLAY_OBJ.printV());
    Q("#POSd").txt(DISPLAY_OBJ.printPos());
    Q("#IDd").txt(DISPLAY_OBJ.printId());

    COUNT++;
    Q("#COUNTd").txt(`${COUNT}`);

    requestAnimationFrame(anim);
}

const onOff = (b: boolean) => {
    return `${b ? "ON" : "OFF"}`;
};

const toggleAnim = (val?: boolean) => {
    ANIM = typeof val === "boolean" ? val : !ANIM;
    Q("#ANIMd").innerHTML = onOff(ANIM);
    if (ANIM) {
        anim();
    }
};

Q("#Qtrolls").app(
    Qbutton("ANIMATION", toggleAnim, "ANIMb"),

    Qp("ON/OFF: ").ap(Qspan(onOff(ANIM), "ANIMd")),
    Qp("OBJECT DISPLAY ID: ").ap(Qspan(DISPLAY_OBJ.printId(), "IDd")),
    Qp("V: ").ap(Qspan(DISPLAY_OBJ.printV(), "Vd")),
    Qp("POS: ").ap(Qspan(DISPLAY_OBJ.printPos(), "POSd")),
    Qp("FRAME COUNT: ").ap(Qspan(`${COUNT}`, "COUNTd"))
);

window.addEventListener("load", anim);
