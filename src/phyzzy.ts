import { rcis } from "./mods/complex.js";
import { Obj, ObjFac, Bounds } from "./mods/phys.js";
import { Qspan, Q, Qp, Qbutton, initQ, getCtx } from "./mods/Qtils.js";

const BUFF = 30;
const TITLE = "phyzzy";
const BACKGROUND = "white";
const DIMS = [1500, 900];
const BOUNDS: Bounds = {
    top: 0 - BUFF,
    bot: DIMS[1] + BUFF,
    left: 0 - BUFF,
    right: DIMS[0] + BUFF,
};

const ctx = getCtx();

var DISPLAY_OBJ: Obj;
var COUNT = 0;
var ANIM = false;

initQ({ qtitle: TITLE, background: BACKGROUND, dims: DIMS });

const allObjs: Obj[] = [];
const objNum = 30;
const rMinMax = [10, 30];
const vMax = 5;
const mMinMax = [1, 20];

const toggleAnim = (val?: boolean) => {
    ANIM = typeof val === "boolean" ? val : !ANIM;
    Q("#ANIMb").txt(`${ANIM ? "pause" : "unpause"}`);
    anim();
};

const randVec = () => {
    return rcis(Math.random() * vMax, Math.random() * Math.PI * 2).asVec();
};

const resetCanvas = () => {
    const tmp = ctx.fillStyle;
    ctx.fillStyle = BACKGROUND;
    //@ts-ignore
    ctx.fillRect(0, 0, ...DIMS);
    ctx.fillStyle = tmp;
};

const updateDisplays = () => {
    Q("#Vd").txt(DISPLAY_OBJ.printV());
    Q("#POSd").txt(DISPLAY_OBJ.printPos());
    Q("#IDd").txt(DISPLAY_OBJ.printId());
    Q("#VMAGd").txt(DISPLAY_OBJ.printVmag());
    Q("#KEd").txt(DISPLAY_OBJ.printKe());
    Q("#IDd").txt(DISPLAY_OBJ.printId());
    Q("#Md").txt(DISPLAY_OBJ.printM());
};

const initObjs = () => {
    const ids = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");

    for (let i = 0; i < objNum; i++) {
        if (i === ids.length) {
            console.log("WARNING: ran out of ids");
            break;
        }

        allObjs.push(
            ObjFac({
                v: randVec(),
                r: rMinMax[0] + Math.random() * (rMinMax[1] - rMinMax[0]),
                m: mMinMax[0] + Math.random() * (mMinMax[1] - mMinMax[0]),
                pos: { x: DIMS[0] * Math.random(), y: DIMS[1] / 2 },
                id: `${ids[i]}`,
            })
        );
    }
};

const collide = (objs: Obj[]) => {
    var j;
    var i;
    for (i = 0; i < objs.length - 1; i++) {
        for (j = i + 1; j < objs.length; j++) {
            const io = objs[i];
            const jo = objs[j];
            io.collide(jo);
        }
    }
};

const anim = () => {
    if (!ANIM) return;

    resetCanvas();

    collide(allObjs);
    allObjs.forEach((o) => {
        o.update();
        o.boundsCheck(BOUNDS);
        o.draw(ctx);
    });

    updateDisplays();

    COUNT++;
    Q("#COUNTd").txt(`${COUNT}`);

    requestAnimationFrame(anim);
};

Q("#Qtrolls").app(
    Qbutton(`${ANIM ? "pause" : "unpause"}`, toggleAnim, "ANIMb"),

    Qbutton("reset", () => {
        toggleAnim(false);
        Q("#ANIMb").txt("unpause");
        resetCanvas();
        allObjs.forEach((o) => {
            o.reset();
            o.draw(ctx);
        });
    }),

    Qp("OBJECT DISPLAY ID: ").ap(Qspan("not started", "IDd")),
    Qp("V: ").ap(Qspan("not started", "Vd")),
    Qp("|V|: ").ap(Qspan("not started", "VMAGd")),
    Qp("POS: ").ap(Qspan("not started", "POSd")),
    Qp("KE: ").ap(Qspan("not started", "KEd")),
    Qp("M: ").ap(Qspan("not started", "Md")),
    Qp("FRAME COUNT: ").ap(Qspan(`${COUNT}`, "COUNTd")),

    Qp("MOUSE COORDS: ").ap(Qp("x: none\ty: none", "MOUSEd"))
);

const MOUSE_COORDS = {
    x: 0,
    y: 0,
};

//@ts-ignore
Q("#Qcanvas").lQ("mousemove", (e: MouseEvent) => {
    MOUSE_COORDS.x = e.offsetX;
    MOUSE_COORDS.y = e.offsetY;
    Q("#MOUSEd").txt(`x: ${MOUSE_COORDS.x}\ty: ${MOUSE_COORDS.y}`);
});

window.addEventListener("load", () => {
    initObjs();
    DISPLAY_OBJ = allObjs[0];
    anim();
    collide(allObjs);
});
