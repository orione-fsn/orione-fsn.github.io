# Contributing

## Setup

1. Clone the repository.
2. Run `npm install`, which also installs the Git hooks.

## Commits

Commit messages follow Conventional Commits. Every commit has a title and a
body:

```text
type(scope): title

Body: what changed and why.
```

- **Type:** `feat`, `fix` and `perf` trigger a release, while `docs`, `style`,
  `refactor`, `test`, `chore`, `build` and `ci` don't. Add `!` after the type or
  scope (`feat!:`) for a breaking change, which triggers a major release (a
  minor one while the version is below 1.0).
- **Scope:** recommended. Whenever the change fits a scope listed in
  [`commitlint.config.mjs`](commitlint.config.mjs), use it. Otherwise, leave the
  scope out; commitlint warns but accepts the commit. Do not create a scope for
  a one-off change. Create one only when a new area of the personal website
  needs it, and add it to `scope-enum` in the same commit.
- **Body:** required.

The website and its content are the product of this repository, so a change to
either triggers a release:

| Change                                                             | Commit                   | Release |
| ------------------------------------------------------------------ | ------------------------ | ------- |
| New content (such as an article or a project), or a major addition | `feat`                   | Minor   |
| New website feature or page                                        | `feat`                   | Minor   |
| Correction to content or to the website                            | `fix`                    | Patch   |
| README or contributing guide                                       | `docs`                   | None    |
| Tooling and settings                                               | `chore`, `ci` or `build` | None    |

## Pull requests

- One change per pull request - reviewed by someone else.
- If you squash merge, the pull request title becomes the commit message, so it
  must follow the same format.

## Rules

- Never commit secrets or client data.
