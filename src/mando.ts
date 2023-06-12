import { Complex, abi } from "./mods/complex.js";
import { Q, Qtag, Qbtn, getQfig, initQapp } from "./mods/Qtils.js";

const Q_FIG = getQfig("mando", [1500, 900], 8, "white");
const Q_APP = initQapp(Q_FIG);
const { ctx, cvs } = Q_APP;

const WIDTH = cvs.width;
const HEIGHT = cvs.height;
const CXW = 1;
const CXH = 1;
const DW = CXW / WIDTH;
const DH = CXH / HEIGHT;

ctx.translate(WIDTH / 2, HEIGHT / 2);

const MAX = 2;
const ITER = 50;
const CONV_THRESH = 1e-5;

function Z(c: Complex, iter: number, z?: Complex): Complex {
    if (iter === 0) return z;
    z = z ? z : c;
    const zNext = z.Pow(2).Sum(c);
    const d = Math.abs(z.r - zNext.r);
    if (d < CONV_THRESH) {
        return zNext;
    }
    return Z(zNext, --iter, c);
}

async function main(): Promise<void> {
    ctx.fillStyle = "red";

    for (var i = 0; i < WIDTH; i++) {
        for (var j = 0; j < HEIGHT; j++) {
            const iz = abi(i * DW, j * DH);
            const res = Z(iz, ITER);
            if (Math.abs(res.r - iz.r) < MAX) {
                ctx.fillRect(i, j, 1, 1);
            }
        }
    }
}

Q("#Qcontrols").append(
    Qbtn("draw-it", async () => {
        const qs = Q("#state");
        qs.textContent = "WORKING...";
        await main();
        qs.textContent = "DONE";
    }),

    Qtag("span", "STATE: ").appQ(Qtag("span", "NOT STARTED", { id: "state" })),

    Qbtn("reset", () => {
        const { ctx } = Q_APP;
        const { background, dims } = Q_FIG;
        const tmp = ctx.fillStyle;

        ctx.fillStyle = background;
        //@ts-ignore
        ctx.fillRect(0, 0, ...dims);
        ctx.fillStyle = tmp;
    })
);

document.addEventListener("load", main);
