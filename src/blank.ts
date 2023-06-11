import { Q, Qtag, Qbutton, getQfig, initQapp } from "./mods/Qtils.js";

const Q_FIG = getQfig("blank .app", [1500, 900], 8, "white");

const Q_APP = initQapp(Q_FIG);

Q("#Qcontrols").append(
    Qbutton("f", () => {
        const delta = Math.floor(255 / Q_FIG.numCells);
        for (let i = 0; i < Q_FIG.numCells; i++) {
            for (let j = 0; j < Q_FIG.numCells; j++) {
                Q_APP.ctx.fillStyle = `rgb(${Math.floor(
                    255 - delta * i
                )}, ${Math.floor(255 - delta * j)}, 0)`;
                Q_APP.ctx.fillRect(
                    j * Q_FIG.dimsScaled[0],
                    i * Q_FIG.dimsScaled[1],
                    Q_FIG.dimsScaled[0],
                    Q_FIG.dimsScaled[1]
                );
            }
        }
    }),

    Qbutton("reset", () => {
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

    // Qbutton("click me!", () => {
    //     Q("#Qcontrols").append(Qtag("p", "clicked!"));
    // }),

    // Qbutton("reset-paras", () => {
    //     QQ("#Qcontrols > p").forEach((e) => {
    //         e.remove();
    //     });
    // }),
);
