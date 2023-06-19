import { Qspan, Q, Qp, Qbutton, initQ, getCtx } from "./mods/Qtils.js";

import { Obj, ObjFac, Bounds } from "./mods/phys.js";

const TITLE = "phyzzy";
const BACKGROUND = "white";
const DIMS = [1500, 900];

const ctx = getCtx();

var COUNT = 0;
var ANIM = true;
var R = 10;
const BOUNDS: Bounds = {
    top: 0 - R,
    bot: DIMS[1] + R,
    left: 0 - R,
    right: DIMS[0],
};

initQ({ qtitle: TITLE, background: BACKGROUND, dims: DIMS });

const allObjs: Obj[] = [];
allObjs.push(
    ObjFac({
        v: { x: 4, y: -1 },
        r: R,
        m: 9,
        pos: { x: 0, y: DIMS[1] / 2 },
        id: "C",
    }),
    ObjFac({
        v: { x: 5, y: 0 },
        r: R,
        m: 1,
        pos: { x: 0, y: DIMS[1] / 3 },
        id: "D",
    })
);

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
        o.boundsCheck(BOUNDS);
        o.draw(ctx);
    });

    Q("#Vd").txt(DISPLAY_OBJ.printV());
    Q("#POSd").txt(DISPLAY_OBJ.printPos());
    Q("#IDd").txt(DISPLAY_OBJ.printId());
    Q("#VMAGd").txt(DISPLAY_OBJ.printVmag());
    Q("#KEd").txt(DISPLAY_OBJ.printKe());
    Q("#IDd").txt(DISPLAY_OBJ.printId());

    COUNT++;
    Q("#COUNTd").txt(`${COUNT}`);

    requestAnimationFrame(anim);
}

const onOff = (b: boolean) => {
    return `${b ? "unpaused" : "paused"}`;
};

const toggleAnim = (val?: boolean) => {
    ANIM = typeof val === "boolean" ? val : !ANIM;
    Q("#ANIMd").txt(onOff(ANIM));
    if (ANIM) {
        anim();
    }
};

Q("#Qtrolls").app(
    Qbutton("pause", toggleAnim, "ANIMb"),
    Qbutton("reset", () => {
        toggleAnim(false);
        resetCanvas();
        allObjs.forEach((o) => {
            o.reset();
            o.draw(ctx);
        });
    }),

    Qp("ON/OFF: ").ap(Qspan(onOff(ANIM), "ANIMd")),
    Qp("OBJECT DISPLAY ID: ").ap(Qspan(DISPLAY_OBJ.printId(), "IDd")),
    Qp("V: ").ap(Qspan(DISPLAY_OBJ.printV(), "Vd")),
    Qp("|V|: ").ap(Qspan(DISPLAY_OBJ.printVmag(), "VMAGd")),
    Qp("POS: ").ap(Qspan(DISPLAY_OBJ.printPos(), "POSd")),
    Qp("KE: ").ap(Qspan(DISPLAY_OBJ.printKe(), "KEd")),
    Qp("M: ").ap(Qspan(DISPLAY_OBJ.printM(), "Md")),
    Qp("FRAME COUNT: ").ap(Qspan(`${COUNT}`, "COUNTd"))
);

window.addEventListener("load", anim);
