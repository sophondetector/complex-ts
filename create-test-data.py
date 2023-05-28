import math
import json

OUTPUT = "lib/validation-data.json"
NUM = 16


def c_round(z: complex, ndigits: int = 5) -> complex:
    return complex(round(z.real, ndigits), round(z.imag, ndigits))


def _zero(n: float, err: float = 1e-10):
    return 0 if abs(n) < err else n


def c_zero(z: complex, err: float = 1e-10) -> complex:
    return complex(_zero(z.real, err), _zero(z.imag, err))


def c_as_dict(z: complex, check_zero: bool = True) -> dict:
    return {
        "real": _zero(z.real) if check_zero else z.real,
        "imag": _zero(z.imag) if check_zero else z.imag
    }


def get_add_result(z: complex, w: complex) -> dict:
    ans = z + w
    return {
        "test": f'{c_round(z)} + {c_round(w)}',
        "z": c_as_dict(z),
        "w": c_as_dict(w),
        "ans": c_as_dict(ans),
    }


def get_mul_result(z: complex, w: complex) -> dict:
    ans = z * w
    return {
        "test": f'{c_round(z)} * {c_round(w)}',
        "z": c_as_dict(z),
        "w": c_as_dict(w),
        "ans": c_as_dict(ans),
    }


def get_div_result(z: complex, w: complex) -> dict:
    ans = z / w
    return {
        "test": f'{c_round(z)} / {c_round(w)}',
        "z": c_as_dict(z),
        "w": c_as_dict(w),
        "ans": c_as_dict(ans),
    }


def get_conj_result(z: complex) -> dict:
    ans = z.conjugate()
    return {
        "test": f'{z}.conjugate()',
        "z": c_as_dict(z),
        "ans": c_as_dict(ans),
    }


def main() -> int:
    output = {
        "add": [],
        "mul": [],
        "div": [],
        "conj": []
    }

    d = (2 * math.pi) / NUM
    for i in range(NUM):
        _id = i * d
        _jd = -(i + 5) * d

        z = complex(math.cos(_id), math.sin(_id))
        w = complex(math.cos(_jd), math.sin(_jd))

        output["add"].append(get_add_result(z, w))
        output["mul"].append(get_mul_result(z, w))
        output["div"].append(get_div_result(z, w))
        output["conj"].append(get_conj_result(z))

    with open(OUTPUT, 'w') as fh:
        json.dump(output, fh, indent=4)

    print("done")

    return 0


if __name__ == '__main__':
    main()
