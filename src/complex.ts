export const TWOPI = 2 * Math.PI;
export const ROOT2 = Math.sqrt(2);

interface ComplexInterface {
    x: number;
    y: number;
    r: number;
    th: number;
    Sum(z: ComplexInterface): ComplexInterface;
    Mul(z: ComplexInterface): ComplexInterface;
    Div(z: ComplexInterface): ComplexInterface;
    Exp(z: ComplexInterface): ComplexInterface;
    // print(): string;
    // printPolar(): string;
    // printCoords(): string;
}

export function cxPolar(r: number, th: number): ComplexInterface {
    return {
        x: Math.cos(th),
        y: Math.sin(th),
        r: r,
        th: th,

        Sum(z: ComplexInterface): ComplexInterface {
            return cxPolar(this.r * z.r, (this.th + this.th) % TWOPI);
        },

        Mul(z: ComplexInterface): ComplexInterface {
            throw Error("Mul not implemented");
        },

        Div(z: ComplexInterface): ComplexInterface {
            throw Error("Div not implemented");
        },

        Exp(z: ComplexInterface): ComplexInterface {
            throw Error("Exp not implemented");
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
            throw Error("Div not implemented");
        },

        Exp(z: ComplexInterface): ComplexInterface {
            throw Error("Exp not implemented");
        },
    };
}
