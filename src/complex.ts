export const TWOPI = 2 * Math.PI;
export const ROOT2 = Math.sqrt(2);

interface PolarInput {
    r: number;
    th: number;
}

interface CoordInput {
    x: number;
    y: number;
}

export class Coord implements CoordInput {
    x: number;
    y: number;

    /**
     * your classic Coord vector; if y is not given assumed to = x
     * @param x x dimension
     * @param y y dimension
     */
    constructor(x: number, y?: number) {
        this.x = x;
        this.y = y ?? x;
    }
}

// TODO: implement Polar/ComplexInput
interface ComplexInterface {
    x: number;
    y: number;
    r: number;
    th: number;
    Sum(z: ComplexNumber): ComplexNumber;
    Mul(z: ComplexNumber): ComplexNumber;
    Div(z: ComplexNumber): ComplexNumber;
    Exp(z: ComplexNumber): ComplexNumber;
    print(): string;
    printPolar(): string;
    printCoords(): string;
}

// TODO: make ComplexNumber props read only
export class ComplexNumber implements ComplexInterface {
    x: number;
    y: number;
    r: number;
    th: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.r = Math.sqrt(x * x + y * y);
        this.th = Math.atan(y / x);
    }

    print() {
        return `${this.printCoords()} | ${this.printPolar()}`;
    }

    printCoords() {
        return `<${this.x} + i${this.y}>`;
    }

    printPolar() {
        return `<${this.r}cis( ${this.th})>`;
    }

    Sum(z: ComplexNumber): ComplexNumber {
        return new ComplexNumber(this.x + z.x, this.y + z.y);
    }

    Mul(z: ComplexNumber): ComplexNumber {
        return new ComplexNumber(
            this.x * z.x - this.y * z.y,
            this.x * z.y + this.y * z.x
        );
    }

    Div(z: ComplexNumber): ComplexNumber {
        throw new Error("Div not implemented");
    }

    Exp(z: ComplexNumber): ComplexNumber {
        throw new Error("Exp not implemented");
    }
}
