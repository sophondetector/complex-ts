export const TWOPI = 2 * Math.PI;
export const ROOT2 = Math.sqrt(2);

export interface Complex {
    x: number;
    y: number;
    r: number;
    th: number;
    Sum(z: Complex): Complex;
    Mul(z: Complex): Complex;
    Div(z: Complex): Complex;
    Exp(z: Complex): Complex;
    Eq(z: Complex): boolean;
    Conj(): Complex;
    print(): string;
    printPolar(): string;
    printCoord(): string;
}

function _complexFactory(a: number, b: number, isPolar: boolean): Complex {
    return {
        x: isPolar ? a * Math.cos(b) : a,
        y: isPolar ? b * Math.sin(b) : b,
        r: isPolar ? a : Math.sqrt(a * a + b * b),
        th: isPolar ? b : Math.atan(b / a),

        Sum(z: Complex): Complex {
            return coordC(this.x + z.x, this.y + z.y);
        },

        Mul(z: Complex): Complex {
            return coordC(
                this.x * z.x - this.y * z.y,
                this.x * z.y + this.y * z.x
            );
        },

        Div(z: Complex): Complex {
            return polarC(this.r / z.r, this.th - z.th);
        },

        Exp(z: Complex): Complex {
            throw Error("Exp not implemented");
        },

        Conj(): Complex {
            return coordC(this.x, -this.y);
        },

        Eq(z: Complex): boolean {
            return z.x === this.x && z.y === this.y;
        },

        print(): string {
            return `${this.printCoord()} | ${this.printPolar()}`;
        },

        printPolar(): string {
            return `(${this.r})cis(${this.th})`;
        },

        printCoord(): string {
            return `${this.x} ${this.y < 0 ? "-" : "+"} i${this.y}`;
        },
    };
}

export function polarC(th: number, r: number = 1): Complex {
    return _complexFactory(r, th, true);
}

export function coordC(x: number, y: number = 0): Complex {
    return _complexFactory(x, y, false);
}
