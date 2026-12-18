---
name: sdd
description: Use it whenever you work with Spec-Driven Development in this project (docs/constitution.md or any file inside specs/) - drafting, reviewing or changing specs, plans and tasks, or implementing and validating a spec's tasks.
---

# Spec-Driven Development (SDD)

## Flow

Constitution → Spec → Clarification → Plan → Tasks → Implementation → Validation → Change.

- Read `docs/constitution.md` before any phase; nothing may contradict it.
- Never move to the next phase without the user's explicit approval.
- The spec rules: if something is not in the spec, it is not implemented. If a decision is missing, stop and ask.
- A requirements change goes first into the spec, then into the plan and tasks, and last into the code.
- Each spec lives in its own folder: `specs/NNN-name/` with `spec.md`, `plan.md` and `tasks.md`.
- If the feature already exists in `src/app/`, the spec records how it behaves today. Gaps go under "Open questions" as suggested changes. Once the spec is approved, ask the user which open questions to resolve (each becomes a FR change) and whether to cover the FRs that have no tests; with that answer the flow continues through Plan, Tasks, Implementation and Validation. If the user picks none, the flow stops after Clarification.
- At the end of each phase, update `MEMORY.md`.

## Agents and commands

Each phase belongs to one agent in `.claude/agents/`; the `/sdd-*` command runs that phase by hand. `coordinator` runs the whole flow, delegating to the other three and stopping for approval between phases.

| Phase          | Agent         | Command             | Limits                                                          |
| -------------- | ------------- | ------------------- | --------------------------------------------------------------- |
| Constitution   | —             | `/sdd-constitution` | Proposes only; writes after approval.                           |
| Spec           | `planner`     | `/sdd-spec`         | Writes only in `specs/` and `MEMORY.md`.                        |
| Clarification  | `reviewer`    | `/sdd-clarify`      | Detects only; never edits files.                                |
| Plan           | `planner`     | `/sdd-plan`         | Needs `Status: approved`.                                       |
| Tasks          | `planner`     | `/sdd-tasks`        | Needs an approved plan.                                         |
| Implementation | `implementer` | `/sdd-implement`    | ONE task per call, tests first.                                 |
| Validation     | `reviewer`    | `/sdd-validate`     | Starts with `VERDICT: APPROVED` or `VERDICT: CHANGES REQUIRED`. |
| Change         | `planner`     | `/sdd-change`       | Spec first; plan and tasks only when asked.                     |

- `/sdd-status` says which phase a spec is in and the next command to run.
- A small change that does not deserve a spec goes through `/feature`, not this flow.
- Subagents do not see the conversation: pass them the phase, the user's request and decisions, the spec folder and the rules to read (`CLAUDE.md`, `MEMORY.md`, `docs/constitution.md`).
- `reviewer` cannot edit `MEMORY.md`: it returns the lines to record and `planner` writes them.

## Language

The `.md` documents (specs, plans, tasks, `MEMORY.md`, constitution) are written in Spanish; the template headings, the EARS keywords and the task format below stay in English, as written. Code, identifiers, test names and commit messages are in English. The `Status:` line and its values (`draft`, `approved`, `implemented`) and the `[NEEDS CLARIFICATION]` marker stay as they are, because agents read them.

## Spec template (spec.md)

```
# Spec NNN — <Name>
Status: draft | approved | implemented
## Context and goal
## Users
## User stories
- US-1. As a <role>, I want <action> so that <benefit>.
## Definitions (only if some terms can be read in more than one way)
## Functional requirements
## Non-functional requirements
## Edge cases
## Out of scope
## Completion criteria
## Open questions
- [NEEDS CLARIFICATION] <question>
```

The spec describes the WHAT and the WHY. No stack, architecture or file names.

A spec is about 100 lines: at most 5 user stories, 10 FRs, 4 NFRs, 5 edge cases, 5 out-of-scope items and 6 completion criteria, each in one or two lines. Edge cases and out-of-scope items cover only what the change touches or what a reader would expect from it. Behaviour the change leaves untouched, and how something will be verified, stay out of the spec. If it does not fit, propose splitting the spec.

## Requirements in EARS

- FR-x: WHEN <event>, THE SYSTEM SHALL <response>.
- FR-x: IF <unwanted condition>, THEN THE SYSTEM SHALL <response>.
- FR-x: WHILE <state>, THE SYSTEM SHALL <response>.
- FR-x: THE SYSTEM SHALL <permanent behaviour>.

Every FR must be verifiable: no "fast", "intense" or "nice" without a measurable criterion.

## Plan (plan.md)

Files and responsibilities · Public API (inputs, outputs, exported types) · State and what is derived from it · Where browser side effects live (SSR/prerender safe) · Template and accessibility · Decisions justified with the discarded alternative · Test strategy with Vitest and TestBed, and what is left to validate in a browser. State which FRs each part covers.

## Tasks (tasks.md)

```
- [ ] **Tn. <Description>.** FR-x, FR-y
- Done when: <verifiable check>.
```

At most 20-30 min per task, in dependency order. If there are more than 10, propose splitting the spec.

## Implementation

One task at a time: tests first (red), then the code, `pnpm test` green, tick the task and stop.

## Validation

`pnpm test` green, `pnpm lint` clean, `pnpm build` with no errors or new budget warnings, `pnpm exec prettier --check .` clean, and for UI changes a check in `pnpm start` with no AXE violations (WCAG AA).
