import math
import json

OUTPUT = "lib/validation-data.json"
I_ROOT2 = 1/math.sqrt(2)
# ROOT3_2 = math.sqrt(3)/2
NUM = 8


def _zero(n: float, err: float = 1e-14) -> float:
    return 0 if abs(n) < err else n


def _czero(c: complex) -> complex:
    return complex(_zero(c.real), _zero(c.imag))


def get_add_result(z: complex, w: complex) -> dict:
    z = _czero(z)
    w = _czero(w)
    ans = _czero(z + w)
    return {
        "test": f'{str(z)} + {str(w)}',
        "z": {
            "real": z.real,
            "imag": z.imag
        },
        "w": {
            "real": w.real,
            "imag": w.imag
        },
        "ans": {
            "real": ans.real,
            "imag": ans.imag
        }
    }


def get_mul_result(z: complex, w: complex) -> dict:
    z = _czero(z)
    w = _czero(w)
    ans = _czero(z * w)
    return {
        "test": f'{str(z)} * {str(w)}',
        "z": {
            "real": z.real,
            "imag": z.imag
        },
        "w": {
            "real": w.real,
            "imag": w.imag
        },
        "ans": {
            "real": ans.real,
            "imag": ans.imag
        }
    }


def get_div_result(z: complex, w: complex) -> dict:
    z = _czero(z)
    w = _czero(w)
    ans = _czero(z / w)
    return {
        "test": f'{str(z)} / {str(w)}',
        "z": {
            "real": z.real,
            "imag": z.imag
        },
        "w": {
            "real": w.real,
            "imag": w.imag
        },
        "ans": {
            "real": ans.real,
            "imag": ans.imag
        }
    }


def main() -> int:
    output = {
        "add": [],
        "mul": [],
        "div": [],
    }
    d = (2 * math.pi) / NUM
    for i in range(NUM):
        _id = i * d
        _jd = -i * d

        z = complex(math.cos(_id), math.sin(_id))
        w = complex(math.cos(_jd), math.sin(_jd))

        output["add"].append(get_add_result(z, w))
        output["mul"].append(get_mul_result(z, w))
        output["div"].append(get_div_result(z, w))

    with open(OUTPUT, 'w') as fh:
        json.dump(output, fh, indent=4)

    print("done")

    return 0


if __name__ == '__main__':
    main()
