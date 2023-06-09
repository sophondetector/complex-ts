import { Q, QQ, makeEle, createPanelButton } from "./mods/utils.js";

type Vec2 = [number, number];

const TITLE = "blank .app";
const DIMS: Vec2 = [1500, 900];
const NUM = 8;
const [SCALEX, SCALEY] = DIMS.map((d) => Math.floor(d / NUM));
const DELTA = Math.floor(255 / NUM);
const BACKGROUND = "white";

const app = Q("#app") as HTMLCanvasElement;
const ctx = app.getContext("2d") as CanvasRenderingContext2D;
[app.width, app.height] = DIMS;

const f = () => {
    for (let i = 0; i < NUM; i++) {
        for (let j = 0; j < NUM; j++) {
            ctx.fillStyle = `rgb(${Math.floor(255 - DELTA * i)}, ${Math.floor(
                255 - DELTA * j
            )}, 0)`;
            ctx.fillRect(j * SCALEX, i * SCALEY, SCALEX, SCALEY);
        }
    }
};

const g = () => {
    const getCvec = (r, g) => {
        return [255 - DELTA * r, 255 - DELTA * g];
    };

    const getStyle = (r, g) => {
        const cv = getCvec(r, g);
        return `rgb(0, ${cv[0]}, ${cv[1]})`;
    };

    for (let i = 0; i < NUM; i++) {
        for (let j = 0; j < NUM; j++) {
            ctx.strokeStyle = getStyle(i, j);
            ctx.beginPath();
            ctx.arc(
                SCALEX / 2 + j * SCALEX,
                SCALEY / 2 + i * SCALEY,
                SCALEY / 2,
                0,
                2 * Math.PI,
                true
            );
            ctx.stroke();
        }
    }
};

window.addEventListener("load", () => {
    app.style.backgroundColor = BACKGROUND;

    QQ(".title").forEach((n) => (n.textContent = TITLE));

    createPanelButton("f", f);
    createPanelButton("g", g);
    createPanelButton("reset", () => {
        const tmp = ctx.fillStyle;
        ctx.fillStyle = BACKGROUND;
        ctx.fillRect(0, 0, ...DIMS);
        ctx.fillStyle = tmp;
    });

    const slider = makeEle("input", {
        type: "range",
        min: 0,
        max: 100,
        value: 50,
        id: "theta",
    });

    const sliderValue = makeEle("span", {
        innerText: slider.value,
    });

    slider.addEventListener("input", () => {
        sliderValue.textContent = slider.value;
    });

    [slider, sliderValue].forEach((e) => {
        Q("#control-panel").appendChild(e);
    });
});
