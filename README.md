# Personal Website

> My personal website: the entry point to who I am, what I know and what I do.

[![CI](https://github.com/orione-fsn/orione-fsn.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/orione-fsn/orione-fsn.github.io/actions/workflows/ci.yml)

## About

This repository holds the source of my personal website. It brings every part of
my know-how together in one place, including:

- **Resume:** my experience and skills.
- **Projects:** what I have built and worked on.
- **Articles:** my ideas and what I learn.

The website's address will be <https://orione-fsn.github.io>, served by GitHub
Pages.

**Status:** only the tooling is in place. The website and its content are still
to come.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 26. With [nvm](https://github.com/nvm-sh/nvm),
  run `nvm install` to get the version set in [`.nvmrc`](./.nvmrc).
- npm, which comes with Node.js.

For now, Node.js is only needed for the tooling (formatting and commit checks).

### Install

```bash
git clone https://github.com/orione-fsn/orione-fsn.github.io.git
cd orione-fsn.github.io
npm install
```

`npm install` also turns on the Git hooks:

- **`pre-commit`** formats the staged files with Prettier.
- **`commit-msg`** checks the commit message with commitlint.

### Format

```bash
npm run format        # format every file
npm run format:check  # only check, as CI does
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the commit and pull request rules.

## Project structure

```text
.
├── .claude/                       # instructions for Claude
├── .github/                       # Dependabot and GitHub Actions workflows
├── .husky/                        # Git hooks
├── .vscode/                       # shared editor settings
├── commitlint.config.mjs          # commit message rules and scopes
├── release-please-config.json     # release settings
├── .release-please-manifest.json  # current released version
├── CONTRIBUTING.md
├── LICENSE
└── package.json                   # scripts and development tools
```

## Dependency updates

Dependabot opens pull requests every Monday for the npm packages and the GitHub
Actions — see [`.github/dependabot.yml`](./.github/dependabot.yml). Security
updates are turned on in the repository settings and arrive as soon as an
advisory is published.

- **Cooldown:** a new version is only proposed once it is a week old.
- **Groups:** related packages come in one pull request (`format` for Prettier,
  `commit-hooks` for commitlint, husky and lint-staged). All the Actions come
  together in another pull request.
- **Commit messages:** `fix(deps)` for dependencies (release-please cuts a patch
  release), `chore(deps-dev)` for devDependencies and `ci(deps)` for Actions (no
  release).

## Versioning & changelog

Releases follow [SemVer](https://semver.org/) and are cut automatically by
[release-please](https://github.com/googleapis/release-please) from
[Conventional Commits](https://www.conventionalcommits.org/): merging into
`main` opens or updates a release pull request, and merging that tags the
version and writes `CHANGELOG.md` (generated, do not edit by hand).

## Licence

Proprietary — see [LICENSE](./LICENSE).
