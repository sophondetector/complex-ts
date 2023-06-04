import { Q, QQ } from "./mods/utils.js";

type Vec2 = [number, number];

const TITLE = "blank .app";
const DIMS: Vec2 = [1500, 900];
const NUM = 6;
const [SCALEX, SCALEY] = DIMS.map((d) => Math.floor(d / NUM));
const DELTA = Math.floor(255 / NUM);
const CENTER: Vec2 = DIMS.map((n) => n / 2);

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
    const n = 6;
    const cd = Math.floor(255 / n);

    const getCvec = (r, g) => {
        return [255 - cd * r, 255 - cd * g];
    };
    const getStyle = (r, g) => {
        const cv = getCvec(r, g);
        return `rgb(0, ${cv[0]}, ${cv[1]})`;
    };

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            ctx.strokeStyle = getStyle(i, j);
            ctx.beginPath();
            ctx.arc(12.5 + j * 25, 12.5 + i * 25, 10, 0, 2 * Math.PI, true);
            ctx.stroke();
        }
    }
};

window.addEventListener("load", () => {
    QQ(".title").forEach((n) => (n.textContent = TITLE));
    // f();
    g();
});
