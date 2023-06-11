import { Q, Qtag, Qbtn, getQfig, initQapp } from "./mods/Qtils.js";

const Q_FIG = getQfig("blank .app", [1500, 900], 8, "white");

const Q_APP = initQapp(Q_FIG);

anim();

function anim() {
    requestAnimationFrame(anim);
    const { ctx } = Q_APP;
    const { dims, background } = Q_FIG;

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, ...dims);

    const k = 500;
    const m = 800;
    const d = 200;
    const s = m - d * Math.abs(Math.sin(Date.now() / k));
    const [x, y] = dims.map((n) => {
        return (n - s) / 2;
    });

    ctx.fillStyle = "red";
    ctx.fillRect(x, y, s, s);
}

Q("#Qcontrols").append(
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
        min: 0,
        max: 100,
        value: 50,
        id: "angle-slider",
    }).evlQ("input", function () {
        //@ts-ignore
        Q("#angle-slider-display").textContent = this.value;
    }),

    Qtag("span", "50", {
        id: "angle-slider-display",
    })

    // Qbtn("click me!", () => {
    //     Q("#Qcontrols").append(Qtag("p", "clicked!"));
    // }),

    // Qbtn("reset-paras", () => {
    //     QQ("#Qcontrols > p").forEach((e) => {
    //         e.remove();
    //     });
    // }),
);
