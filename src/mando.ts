import { Complex, abi } from "./mods/complex.js";
import { Qtag, Q, Qbtn, getQfig, initQapp } from "./mods/Qtils.js";

const Q_FIG = getQfig("mando", [1500, 900], 8, "white");
const Q_APP = initQapp(Q_FIG);
const { ctx, cvs } = Q_APP;

const PX_WIDTH = cvs.width;
const PX_HEIGHT = cvs.height;
ctx.translate(PX_WIDTH / 2, PX_HEIGHT / 2);

// coordinate width/height
const CXW = 10 / 3;
const CXH = 2;

// conversion factors for pixels
const DW = CXW / PX_WIDTH;
const DH = CXH / PX_HEIGHT;

const THRESH = 2;
const MAX_ITER = 30;
const CONV_THRESH = 1e-5;

function Z(c: Complex, iter: number = 0, z?: Complex): Complex {
    if (iter === MAX_ITER) return z;
    z = z || c;
    const zNext = z.Pow(2).Sum(c);
    const d = Math.abs(z.r - zNext.r);
    if (d < CONV_THRESH) {
        console.log("thresh reached");
        return zNext;
    }
    return Z(c, ++iter, zNext);
}

async function main(): Promise<void> {
    ctx.fillStyle = "red";

    const w2 = PX_WIDTH / 2;
    const h2 = PX_HEIGHT / 2;

    for (var i = -w2; i < w2; i++) {
        for (var j = -h2; j < h2; j++) {
            const ic = i * DW;
            const jc = j * DH;
            const iz = abi(ic, jc);
            const res = Z(iz);
            if (Math.abs(res.r - iz.r) < THRESH) {
                ctx.fillRect(i, j, 1, 1);
            }
        }
    }

    console.log("finished");
}

Q("#Qtrolls").append(
    Qbtn("draw", main),

    Qbtn("reset", () => {
        // TODO: untranslate retranslate
        const { ctx } = Q_APP;
        const { background, dims } = Q_FIG;
        const tmp = ctx.fillStyle;

        ctx.fillStyle = background;
        //@ts-ignore
        ctx.fillRect(0, 0, ...dims);
        ctx.fillStyle = tmp;
    }),

    Qtag("div", "this is text")
        .appQ("p", "this is some more text")
        .appQ("p", "yet more", { id: "some-id" })
);

// document.addEventListener("DOMContentLoaded", main);
