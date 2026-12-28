<div align="center">
  <a href="https://tury.dev"><img src="https://tury.dev/logo.svg" alt="Turystack" width="88" height="88" /></a>
  <h1>@turystack/react-icons</h1>
  <p>657 React icons with stable names, drawn by Solar Icons.</p>
  <p>
    <a href="https://www.npmjs.com/package/@turystack/react-icons"><img src="https://img.shields.io/npm/v/@turystack/react-icons" alt="npm version" /></a>
    <a href="https://github.com/turystack/react-icons/actions/workflows/typecheck.yml"><img src="https://github.com/turystack/react-icons/actions/workflows/typecheck.yml/badge.svg?branch=main" alt="Typecheck and Lint" /></a>
    <a href="https://github.com/turystack/react-icons/actions/workflows/tests.yml"><img src="https://github.com/turystack/react-icons/actions/workflows/tests.yml/badge.svg?branch=main" alt="Tests" /></a>
    <a href="https://github.com/turystack/react-icons/actions/workflows/build.yml"><img src="https://github.com/turystack/react-icons/actions/workflows/build.yml/badge.svg?branch=main" alt="Build" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&amp;logoColor=white" alt="TypeScript" /></a>
    <a href="https://github.com/turystack/react-icons/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license" /></a>
  </p>
  <p>
    <a href="https://tury.dev/libs/react-icons">Documentation</a> ·
    <a href="https://www.npmjs.com/package/@turystack/react-icons">npm</a> ·
    <a href="https://github.com/turystack/react-icons/issues">Issues</a>
  </p>
</div>

## What it solves

Stable React web icon API backed by Solar Icons.

- **Names for the job:** `DeleteIcon` stays `DeleteIcon` if the drawing changes.
- **Names you already know:** 458 follow `lucide-react`.
- **Brands in two versions:** one inherits the colour, the other keeps the official palette.
- **Only what you import** goes into the build.

## Installation

```bash
pnpm add @turystack/react-icons
```

### Peer dependencies

The host application provides these:

```bash
pnpm add react
```

## Example

```tsx
import { DeleteIcon, GoogleColorIcon } from '@turystack/react-icons'

export function Actions() {
  return (
    <>
      <DeleteIcon color="crimson" size={20} />
      <GoogleColorIcon size={20} />
    </>
  )
}
```

## Entry points

```ts
import { /* … */ } from '@turystack/react-icons'
import { /* … */ } from '@turystack/react-icons/web'
import { iconManifest } from '@turystack/react-icons/manifest'
```

## What is in the set

657 icons in 38 categories, taken from Solar's own grouping rather than a
taxonomy invented here. One API and one set of props across all of them; where
a name came from only tells you how stable it is.

| | | |
|---|---|---|
| **141** | semantic | Named for the job, not the drawing. `DeleteIcon` stays `DeleteIcon` if the artwork behind it changes. |
| **458** | lucide-compatible | Named after `lucide-react` so existing code ports across, drawn by Solar. |
| **29** | brands | Every provider `@turystack/nestjs-social-auth` supports, plus the marks products reach for. |

A lucide name Solar has no glyph for is left out rather than approximated with
a different picture — `Plane`, `Fingerprint`, `Puzzle` and `Barcode` have no
equivalent and are absent on purpose.

Each brand comes twice. `GoogleIcon` inherits `color` like any other icon;
`GoogleColorIcon` keeps the official palette that sign-in buttons need.

```tsx
<GoogleColorIcon size={20} />
<span>Continue with Google</span>
```

Five marks — Apple, GitHub, TikTok, Threads and X — have no colour: they are
black on light grounds and white on dark ones, which is what their guidelines
say. Their colour variant inherits `color` rather than filling with black, so
it stays visible either way.

Two of the remaining marks are legitimately hard to place, and no library can
fix that for you: Snapchat's yellow reads 1.1:1 on white, PayPal's navy 1.5:1
on a dark ground. Both are the real brand colours. Give them a surface that
contrasts — a white chip, a neutral card — or use the monochrome variant.

Only what you import is bundled — the size of the set is not the size of your
build. Measured with Vite on 2026-10-04: the first icon adds about 1.6 kB
gzipped (the shared wrapper rides with it), each one after it 0.2–1 kB, by
drawing.

To build a picker, read the manifest. It is a separate entry point, so nothing
that merely renders an icon pays for a list of all of them.

```ts
import { iconCategories, iconManifest } from '@turystack/react-icons/manifest'

iconManifest.filter((icon) => icon.category === 'weather')
// [{ name: 'CloudCheckIcon', source: 'lucide', category: 'weather' }, …]
```

## Regenerating

Everything under `src/web/{lucide,brands}`, plus `src/manifest.ts`, is
generated. The hand-written semantic icons sit at the root of `src/web` and are
never touched.

```bash
pnpm generate
```

The mapping lives in `scripts/`: `map.mjs` pairs names automatically where the
words agree, `curated.mjs` carries the judgements words cannot make, and
`brands.mjs` lists the marks. Both sides of every pair are checked against the
real catalogues, so a name that does not exist fails the run instead of
shipping a component that imports nothing.

## Documentation

Options, API reference and examples:

**https://tury.dev/libs/react-icons**

## Development

```bash
pnpm install
pnpm typecheck
pnpm check
pnpm build
```

## License

[MIT](https://github.com/turystack/react-icons/blob/main/LICENSE) © Turystack
