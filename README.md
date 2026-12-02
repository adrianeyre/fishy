# Fishy Game

[![CI](https://github.com/adrianeyre/fishy/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/adrianeyre/fishy/actions/workflows/ci.yml?query=branch%3Amaster)
[![Coverage](https://codecov.io/gh/adrianeyre/fishy/graph/badge.svg?branch=master)](https://codecov.io/gh/adrianeyre/fishy)
[![Release](https://github.com/adrianeyre/fishy/actions/workflows/release.yml/badge.svg?branch=master)](https://github.com/adrianeyre/fishy/actions/workflows/release.yml)
[![Pages](https://github.com/adrianeyre/fishy/actions/workflows/pages.yml/badge.svg?branch=master)](https://github.com/adrianeyre/fishy/actions/workflows/pages.yml)
[![Latest release](https://img.shields.io/github/v/release/adrianeyre/fishy?sort=semver)](https://github.com/adrianeyre/fishy/releases/latest)
[![Node](https://img.shields.io/badge/node-%3E%3D26-339933?logo=node.js&logoColor=white)](package.json)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D12-F69220?logo=pnpm&logoColor=white)](package.json)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-FE5196?logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org)
[![semantic-release](https://img.shields.io/badge/semantic--release-conventionalcommits-e10079?logo=semantic-release)](https://github.com/semantic-release/semantic-release)

#### Technologies: TypeScript, React, SCSS, Vite

## Index

- [Installation and Run](#Install)
- [Scripts](#Scripts)
- [Continuous Integration](#CI)
- [Screen Shots](#Shots)
- [Play Fishy](#Play)

## <a name="Install">Installation and Run</a>

Node 26 or newer and pnpm 12 or newer are required (`.nvmrc` pins Node;
`devEngines` in `package.json` enforces both).

- To clone the repo and run the game

```shell
$ git clone https://github.com/adrianeyre/fishy
$ cd fishy
$ nvm use
$ pnpm install
$ pnpm start
```

The dev server listens on http://localhost:3000.

## <a name="Scripts">Scripts</a>

| Script               | What it does                                     |
| -------------------- | ------------------------------------------------ |
| `pnpm start`         | Vite dev server with hot reload                  |
| `pnpm build`         | Typecheck, then build the site into `dist-web`   |
| `pnpm serve`         | Serve the built site for a production smoke test |
| `pnpm test`          | Run the Vitest suite once                        |
| `pnpm test:watch`    | Run the suite in watch mode                      |
| `pnpm test:coverage` | Run the suite with coverage (what CI runs)       |
| `pnpm typecheck`     | `tsc` (TypeScript 7)                             |
| `pnpm lint`          | ESLint                                           |
| `pnpm format:check`  | Prettier, in check mode — what CI runs           |

## <a name="CI">Continuous Integration</a>

- **CI** (`.github/workflows/ci.yml`) runs on every pull request and every push
  to `master`. Format, lint, typecheck, test (with coverage to Codecov) and
  build are separate jobs that run in parallel; **CI passed** is the single
  check to require.
- **Release** (`release.yml`) starts when CI passes on `master`, and
  semantic-release cuts a version from the Conventional Commits.
- **Pages** (`pages.yml`) starts when a release succeeds and publishes the
  game to GitHub Pages.

## <a name="Shots">Screen Shots</a>

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/fishy/master/src/images/screenshot1.png)](https://raw.githubusercontent.com/adrianeyre/fishy/master/src/images/screenshot1.png 'Game View')

[![Screenshot](https://raw.githubusercontent.com/adrianeyre/fishy/master/src/images/screenshot2.png)](https://raw.githubusercontent.com/adrianeyre/fishy/master/src/images/screenshot2.png 'Game View')

## <a name="Play">Play Fishy</a>

- [Fishy](https://adrianeyre.github.io/fishy/) — published to GitHub Pages by the Pages workflow after every release from `master`.
