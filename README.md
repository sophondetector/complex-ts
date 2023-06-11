# untitled-graphics project and Qtils framework

-   `complex-ts` is an implementation of the complex numbers in typescript
-   `Qtils` is my framework for making demo-type sites
-   `automata` is intended to be a playground for defining cellular automata.
-   `plot` is intended to be a graphing calculator playground.
-   `blank` is for learning and experimenting with the canvas api.

## running

open one of the `html` files in `static/` and open with live server.

## dev

-   run `tsc -w` in a separate window

```sh
npm i --save-dev
npm run test
```

### style

#### filenames

Any file that is _part_ `Qtils` framework begins with capital `Q`. If the next letter is lowercase there is no space, if the next letter is capital as well then it must be preceeded by a `_`.

Bad: `QFoo.html`

Good: `Q_Foo.html` or `Qfoo.html`

#### code

The same rules apply to function and variable names as they do to filenames with some additional rules:

-   _functions_ should follow the format `Q[a-z]+` or `[a-z]+Q[a-z]+` e.g. `Qtag("a", { href: "example.com" })` or `initQthing`
-   _methods_ should follow the format /[a-z]{,3}Q/ e.g. `Qtag("a", { href: "example.com" }).fooQ(...args)`
-   Capital `Q` should not appear in variable names except in the following format `Q_FOO` (e.g. if all caps).
-   `classes` and `interfaces` should be name with the `Q_[A-Z][a-z]+` pattern

### Qtils 'magic' selectors

TODO

-   `.Qtitle`
-   `#Qfooter`
-   `#Qcontrols`
-   `#Qcanvas`
-   `#Qentry`
