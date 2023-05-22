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
    print(): string;
    printPolar(): string;
    printCoord(): string;
}

function _printPolar(z: ComplexInterface) {
    return `${z.r} cis(${z.th})`;
}

function _printCoord(z: ComplexInterface) {
    return `${z.x} + i${z.y}`;
}

function _print(z: ComplexInterface) {
    return `${_printCoord(z)} | ${_printPolar(z)}`;
}

function _eq(z: ComplexInterface, w: ComplexInterface): boolean {
    return z.x === w.x && z.y === w.y;
}

export function cxPolar(r: number, th: number): ComplexInterface {
    return {
        x: Math.cos(th),
        y: Math.sin(th),
        r: r,
        th: th,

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

        Eq(z: ComplexInterface): boolean {
            return _eq(this, z);
        },

        print(): string {
            return _print(this);
        },

        printPolar(): string {
            return _printPolar(this);
        },

        printCoord(): string {
            return _printCoord(this);
        },
    };
}

export function cxCoord(x: number, y: number): ComplexInterface {
    return {
        x: x,
        y: y,
        r: Math.sqrt(x * x + y * y),
        th: Math.atan(y / x),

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

        Eq(z: ComplexInterface): boolean {
            return _eq(this, z);
        },

        print(): string {
            return _print(this);
        },

        printPolar(): string {
            return _printPolar(this);
        },

        printCoord(): string {
            return _printCoord(this);
        },
    };
}
