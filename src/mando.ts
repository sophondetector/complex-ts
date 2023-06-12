import { Complex, abi } from "./mods/complex.js";
import { Q, Qtag, Qbtn, getQfig, initQapp } from "./mods/Qtils.js";

const Q_FIG = getQfig("mando", [1500, 900], 8, "white");
const Q_APP = initQapp(Q_FIG);

const ITER = 10;
const MAX = 2;

function f(z: Complex, iter: number, c: Complex | null = null): Complex {
    if (iter === 0) return z;
    if (!c) {
        c = z;
    }
    return f(z.Pow(2).Sum(c), --iter, c);
}

async function main(): Promise<void> {
    const { width, height } = Q_APP.qvs;
    const { ctx } = Q_APP;
    ctx.fillStyle = "red";

    const cxW = 1;
    const cxH = 1;
    const facW = cxW / width;
    const facH = cxH / height;

    for (var i = 0; i < width; i++) {
        for (var j = 0; j < height; j++) {
            const coords = [i * facW, j * facH];
            const iz = abi(...coords);
            const res = f(iz, ITER);
            if (Math.abs(res.r - iz.r) < MAX) {
                ctx.fillRect(i, j, 1, 1);
            }
        }
    }

    console.log(`main done`);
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
        // ctx.fillRect(0, 0, dims[0], dims[1]);
        //@ts-ignore
        ctx.fillRect(0, 0, ...dims);
        ctx.fillStyle = tmp;
    })
);
