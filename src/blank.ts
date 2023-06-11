import { Q, Qtag, Qbutton, getQfig, initQapp } from "./mods/qutils.js";

const QFIG = getQfig("blank .app", [1500, 900], 8, "white");

const QAPP = initQapp(QFIG);

Q("#control-panel").append(
    Qbutton("f", () => {
        for (let i = 0; i < QFIG.numCells; i++) {
            for (let j = 0; j < QFIG.numCells; j++) {
                QAPP.ctx.fillStyle = `rgb(${Math.floor(
                    255 - QFIG.delta * i
                )}, ${Math.floor(255 - QFIG.delta * j)}, 0)`;
                QAPP.ctx.fillRect(
                    j * QFIG.dimsScaled[0],
                    i * QFIG.dimsScaled[1],
                    QFIG.dimsScaled[0],
                    QFIG.dimsScaled[1]
                );
            }
        }
    }),

    Qbutton("reset", () => {
        const tmp = QAPP.ctx.fillStyle;
        QAPP.ctx.fillStyle = QFIG.background;
        QAPP.ctx.fillRect(0, 0, QFIG.dims[0], QFIG.dims[1]);
        QAPP.ctx.fillStyle = tmp;
    }),

    Qtag("input", {
        type: "range",
        min: 0,
        max: 100,
        value: 50,
        id: "angle-slider",
    }).evQ("input", function () {
        Q("#angle-slider-display").textContent = this.value;
    }),

    Qtag("span", "50", {
        id: "angle-slider-display",
    })

    // Qbutton("click me!", () => {
    //     Q("#control-panel").append(Qtag("p", "clicked!"));
    // }),

    // Qbutton("reset-paras", () => {
    //     QQ("#control-panel > p").forEach((e) => {
    //         e.remove();
    //     });
    // }),
);
