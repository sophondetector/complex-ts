export const TWOPI = 2 * Math.PI;
export const ROOT2 = Math.sqrt(2);

export interface ComplexInterface {
    x: number;
    y: number;
    r: number;
    th: number;
    Sum(z: ComplexInterface): ComplexInterface;
    Mul(z: ComplexInterface): ComplexInterface;
    Div(z: ComplexInterface): ComplexInterface;
    Exp(z: ComplexInterface): ComplexInterface;
    Eq(z: ComplexInterface): boolean;
    Conj(): ComplexInterface;
    print(): string;
    printPolar(): string;
    printCoord(): string;
}

function _complexFactory(
    a: number,
    b: number,
    isPolar: boolean
): ComplexInterface {
    return {
        x: isPolar ? a * Math.cos(b) : a,
        y: isPolar ? b * Math.sin(b) : b,
        r: isPolar ? a : Math.sqrt(a * a + b * b),
        th: isPolar ? b : Math.atan(b / a),

        Sum(z: ComplexInterface): ComplexInterface {
            return cxCoord(this.x + z.x, this.y + z.y);
        },

        Mul(z: ComplexInterface): ComplexInterface {
            return cxCoord(
                this.x * z.x - this.y * z.y,
                this.x * z.y + this.y * z.x
            );
        },

        Div(z: ComplexInterface): ComplexInterface {
            return cxPolar(this.r / z.r, this.th - z.th);
        },

        Exp(z: ComplexInterface): ComplexInterface {
            throw Error("Exp not implemented");
        },

        Conj(): ComplexInterface {
            return cxCoord(this.x, -this.y);
        },

        Eq(z: ComplexInterface): boolean {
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

export function cxPolar(th: number, r: number = 1): ComplexInterface {
    return _complexFactory(r, th, true);
}

export function cxCoord(x: number, y: number = 0): ComplexInterface {
    return _complexFactory(x, y, false);
}
