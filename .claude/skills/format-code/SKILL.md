---
name: format-code
description: Formats this workspace's source code with Prettier. Use it when the user asks to format, prettify or fix the style of files, or before writing a commit.
---

# Format code

Prettier 3 is the only formatter. Its configuration lives in `.prettierrc` (`singleQuote: true`, `printWidth: 200`, `.md` without line wrapping) and `.prettierignore`; never repeat or override those options inline, and never hand-format code that Prettier manages.

## Steps

1. Pick the scope: the files the user names or, otherwise, the uncommitted changes.
2. Check first (read-only): `pnpm exec prettier --check --ignore-unknown <a> <b>` or, for the uncommitted changes, `{ git diff --name-only --diff-filter=d HEAD; git ls-files -o --exclude-standard; } | while read -r f; do [ -L "$f" ] || echo "$f"; done | xargs pnpm exec prettier --check --ignore-unknown` (the `while` skips symbolic links, which Prettier rejects).
3. List the files that would change and ask for approval.
4. Once approved, write: the same command with `--write` instead of `--check`.
5. Report the files that were reformatted, nothing else.

## Class member order

Prettier does not reorder members and `eslint.config.js` does not check it, so apply this order by hand when writing or formatting a class:

1. Private declarations
2. Public declarations
3. Protected declarations
4. Constructor, if any
5. Private methods and functions
6. Public methods and functions
7. Protected methods and functions

## Private member names

Every `private` member (fields, methods and functions, static or not) must start with `_`, for example `private readonly _injector` and `private _resolvePlacement()`. Public and protected members never take the prefix. If a private member lacks it, rename it and update every reference in the class.

## Rules

- Never format the whole project (`prettier --write .`) unless the user asks for it.
- Formatting only: apart from member order and the `_` prefix on private members, no lint fixes, import reordering, renames or refactors in the same pass.
- Do not touch `dist/`, `node_modules/`, `pnpm-lock.yaml` or anything in `.prettierignore`.
- If a file cannot be parsed, stop and show the error instead of editing around it.
- Changing `.prettierrc` or `.prettierignore` is a configuration change: propose the diff and wait.
