import { Complex, abi } from "./mods/complex.js";
import { Q, Qtag, Qbtn, getQfig, initQapp } from "./mods/Qtils.js";

const Q_FIG = getQfig("mando", [1500, 900], 8, "white");
const Q_APP = initQapp(Q_FIG);
const { ctx, cvs } = Q_APP;

const PX_WIDTH = cvs.width;
const PX_HEIGHT = cvs.height;
ctx.translate(PX_WIDTH / 2, PX_HEIGHT / 2);

// coordinate width/height
const CXW = 1;
const CXH = 1;

// in pixels
const CELL_WIDTH = 2;
const CELL_HEIGHT = 2;

// width/height in cells
const GRID_WIDTH = PX_WIDTH / CELL_WIDTH;
const GRID_HEIGHT = PX_HEIGHT / CELL_HEIGHT;

// conversion factors for pixels
const DW = CXW / PX_WIDTH;
const DH = CXH / PX_HEIGHT;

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
    const GW2 = GRID_WIDTH / 2;
    const GH2 = GRID_HEIGHT / 2;
    for (var i = -GW2; i < GW2; i++) {
        for (var j = -GH2; j < GH2; j++) {
            const ip = CELL_WIDTH * (i - 1 / 2);
            const jp = CELL_HEIGHT * (j - 1 / 2);
            const ic = ip * DW;
            const jc = jp * DH;
            const iz = abi(ic, jc);

            const res = Z(iz, ITER);
            if (Math.abs(res.r - iz.r) < MAX) {
                ctx.fillRect(ip, jp, CELL_WIDTH, CELL_HEIGHT);
            }
        }
    }
    console.log("finished");

    // for (var i = 0; i < WIDTH; i++) {
    //     for (var j = 0; j < HEIGHT; j++) {
    //         const iz = abi(i * DW, j * DH);
    //         const res = Z(iz, ITER);
    //         if (Math.abs(res.r - iz.r) < MAX) {
    //             ctx.fillRect(i, j, 1, 1);
    //         }
    //     }
    // }
}

Q("#Qcontrols").append(
    Qbtn("draw", main),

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
