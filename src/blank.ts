import { Q, Qtag, Qbtn, getQfig, initQapp } from "./mods/Qtils.js";

const Q_FIG = getQfig("blank .app", [1500, 900], 8, "white");

const Q_APP = initQapp(Q_FIG);

var TMP_ANIM = true;
var ANIM = true;
var K = 500;

const toggleAnim = (val?: boolean) => {
    ANIM = typeof val === "boolean" ? val : !ANIM;
    if (ANIM) {
        anim();
    }
    Q("#anim-display").innerHTML = `${ANIM ? "ON" : "OFF"}`;
};

function anim() {
    if (!ANIM) {
        return;
    }
    requestAnimationFrame(anim);

    const { ctx } = Q_APP;
    const { dims, background } = Q_FIG;

    ctx.fillStyle = background;
    //@ts-ignore
    ctx.fillRect(0, 0, ...dims);

    const m = 500;
    const d = 200;
    const s = m - d * Math.sin(Date.now() / K);
    const [x, y] = dims.map((n) => {
        return (n - s) / 2;
    });

    ctx.fillStyle = "red";
    ctx.fillRect(x, y, s, s);

    //@ts-ignore
    Q("#S-display").innerText = `${Math.round(s)}`;
}

Q("#Qtrolls").appQQ(
    Qbtn("f", () => {
        const delta = Math.floor(255 / Q_FIG.cellsPerSide);
        for (let i = 0; i < Q_FIG.cellsPerSide; i++) {
            for (let j = 0; j < Q_FIG.cellsPerSide; j++) {
                Q_APP.ctx.fillStyle = `rgb(${Math.floor(
                    255 - delta * i
                )}, ${Math.floor(255 - delta * j)}, 0)`;
                Q_APP.ctx.fillRect(
                    j * Q_FIG.cellDims[0],
                    i * Q_FIG.cellDims[1],
                    Q_FIG.cellDims[0],
                    Q_FIG.cellDims[1]
                );
            }
        }
    }),

    Qbtn("reset", () => {
        const tmp = Q_APP.ctx.fillStyle;
        Q_APP.ctx.fillStyle = Q_FIG.background;
        Q_APP.ctx.fillRect(0, 0, Q_FIG.dims[0], Q_FIG.dims[1]);
        Q_APP.ctx.fillStyle = tmp;
    }),

    Qtag("input", {
        type: "range",
        min: 100,
        max: 1000,
        value: K,
        id: "slider",
    })
        .lQ("input", function () {
            //@ts-ignore
            K = this.value;
            //@ts-ignore
            Q("#slider-display").innerText = K;
        })
        .lQ("mousedown", () => {
            TMP_ANIM = ANIM;
            toggleAnim(false);
        })
        .lQ("mouseup", () => {
            toggleAnim(TMP_ANIM);
        }),

    Qtag("p", "K: ").appQ("span", `${K}`, { id: "slider-display" }),

    Qtag("p", "Animation: ").appQ("span", `${ANIM ? "ON" : "OFF"}`, {
        id: "anim-display",
    }),

    Qtag("div", "Side: ").appQ("span", "", { id: "S-display" }),

    Qbtn("Animation On/Off", toggleAnim),

    Qtag("div", "this is text")
        .appQ("p", "this is some more text")
        .appQ("p", "yet more", { id: "some-id" })

    // Qbtn("click me!", () => {
    //     Q("#Qtrolls").append(Qtag("p", "clicked!"));
    // }),

    // Qbtn("reset-paras", () => {
    //     QQ("#Qtrolls > p").forEach((e) => {
    //         e.remove();
    //     });
    // }),
),
    window.addEventListener("load", anim);
