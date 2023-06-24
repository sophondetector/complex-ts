const TWOPI = 2 * Math.PI;
const E = Math.E;

// TODO: add Comp(z)
// TODO: add _round()
// TODO: make methods able to handle number | Complex
export interface Complex {
    x: number;
    y: number;
    r: number;
    th: number;
    Sum(z: Complex): Complex;
    Neg(): Complex;
    Mul(z: Complex): Complex;
    Div(z: Complex): Complex;
    Exp(): Complex;
    Pow(exp: number | Complex): Complex;
    _PowComplex(exp: Complex): Complex;
    NthRoots(n: number, asGen?: boolean): Generator<Complex> | Array<Complex>;
    _NthRootsGen(n: number): Generator<Complex>;
    _NthRootsArr(n: number): Array<Complex>;
    Eq(z: Complex): boolean;
    Conj(): Complex;
    print(asPolar?: boolean): string;
    _printPolar(): string;
    _printCoord(): string;
    asVec(): { x: number; y: number };
}

function _complexFactory(a: number, b: number, isPolar: boolean): Complex {
    return {
        x: isPolar ? a * Math.cos(b) : a,
        y: isPolar ? a * Math.sin(b) : b,
        r: isPolar ? a : Math.sqrt(a * a + b * b),
        th: isPolar ? b : Math.atan(b / a),

        Sum(z: Complex): Complex {
            return abi(this.x + z.x, this.y + z.y);
        },

        Neg(): Complex {
            return abi(-1 * this.x, -1 * this.y);
        },

        Mul(z: Complex): Complex {
            return abi(
                this.x * z.x - this.y * z.y,
                this.x * z.y + this.y * z.x
            );
        },

        Div(z: Complex): Complex {
            return rcis(this.r / z.r, this.th - z.th);
        },

        Exp(): Complex {
            // e^(a + bi) = e^a * e^bi
            return rcis(Math.pow(Math.E, this.x), this.y);
        },

        Pow(exp: number | Complex): Complex {
            if (typeof exp !== "number") {
                return this._PowComplex(exp);
            } else if (Math.floor(exp) !== exp) {
                throw new Error("only integer exponents supported");
            }

            if (exp === 0) {
                return abi(1, 0);
            }

            var ans = abi(this.x, this.y);
            for (let i = 1; i < exp; i++) {
                ans = ans.Mul(this);
            }
            return ans;
        },

        _PowComplex(exp: Complex): Complex {
            return rcis(
                Math.pow(this.r, exp.x) * Math.pow(E, -exp.y * this.th),
                exp.y * Math.log(this.r) + exp.x * this.th
            );
        },

        NthRoots(
            n: number,
            asGen: boolean = false
        ): Generator<Complex> | Array<Complex> {
            return asGen ? this._NthRootsGen(n) : this._NthRootsArr(n);
        },

        *_NthRootsGen(n: number): Generator<Complex> {
            const start = this.th / n;
            const r = Math.pow(this.r, 1 / n);
            for (let k = 0; k < n; k++) {
                yield rcis(r, start + (k * TWOPI) / n);
            }
        },

        _NthRootsArr(n: number): Array<Complex> {
            return Array.from(this._NthRootsGen(n));
        },

        Eq(z: Complex): boolean {
            return z.x === this.x && z.y === this.y;
        },

        Conj(): Complex {
            return abi(this.x, -this.y);
        },

        asVec(): { x: number; y: number } {
            return { x: this.x, y: this.y };
        },

        print(asPolar: boolean = false): string {
            return asPolar ? this._printPolar() : this._printCoord();
        },

        _printCoord(): string {
            return `${this.x} ${this.y < 0 ? "-" : "+"} ${Math.abs(this.y)} j`;
        },

        _printPolar(): string {
            return `(${this.r})cis(${this.th})`;
        },
    };
}

export function rcis(r: number = 0, th: number = 0): Complex {
    return _complexFactory(r, th, true);
}

export function abi(x: number = 0, y: number = 0): Complex {
    return _complexFactory(x, y, false);
}
