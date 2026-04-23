# js-helper

[![Last commit](https://img.shields.io/github/last-commit/darijavan/js-helper.svg)](https://github.com/darijavan/js-helper/commits/master)
![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/darijavan/js-helper)
[![GitHub closed pull requests](https://img.shields.io/github/issues-pr-closed-raw/darijavan/js-helper)](https://github.com/darijavan/js-helper/issues?q=is%3Apr+is%3Aclosed)
[![GitHub pull requests](https://img.shields.io/github/issues-pr/darijavan/js-helper)](https://github.com/darijavan/js-helper/pulls)
[![GitHub issues](https://img.shields.io/github/issues/darijavan/js-helper)](https://github.com/darijavan/js-helper/issues)
[![GitHub contributors](https://img.shields.io/github/contributors/darijavan/js-helper)](https://github.com/darijavan/js-helper/graphs/contributors)
[![License: GNU](https://img.shields.io/badge/license-GNU-green.svg)](https://github.com/darijavan/js-helper/blob/master/LICENSE)

Small helper utilities that extend native `Number` and `String` prototypes.

## Installation

```bash
pnpm add js-helper
```

## Usage

```js
require("js-helper");

console.log((12345).startsWith(123)); // true
console.log((12345).endsWith(45)); // true
console.log((12345).containsDigit(34)); // true
console.log("hello".reverse()); // "olleh"
```

## Development

```bash
pnpm install
pnpm run typecheck
pnpm run build
```

## Release Process

This repository uses semantic-release through GitHub Actions.

- Push commits using Conventional Commits style.
- Merges to `master` or `main` trigger release automation.
- semantic-release creates GitHub releases and changelogs from commit history.
