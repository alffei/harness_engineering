# Harness Engineering Template

Status: current
Updated: 2026-03-26
Owner: engineering
Purpose: Introduce this open-source starter repository and explain how it turns harness engineering principles into a practical project template.

An agent-native starter repository for building reliable AI coding workflows.

This project turns the core ideas of Harness Engineering into a minimal, runnable template. It treats the repository itself as the AI agent's working environment: code, docs, plans, constraints, validation, and feedback loops all live in versioned project assets rather than in hidden chat history.

## Why This Exists

When AI only writes a small function, prompt quality matters a lot.

When AI starts participating in real software delivery, something else becomes more important: the working environment around the model.

This template is built around that idea:

- `AGENTS.md` should be a map, not a giant prompt blob
- the repository should be the system of record
- architecture rules should be executable, not just documented
- tests, evals, health checks, and metrics should create a feedback loop
- drift should be detected and cleaned continuously

## What You Get

- A short [`AGENTS.md`](./AGENTS.md) that points agents to the right context
- Structured documentation in [`docs/`](./docs/) for design, product specs, plans, references, reliability, security, and quality
- A small layered sample app in [`src/`](./src/) with explicit provider injection
- Guardrail scripts in [`scripts/`](./scripts/) for architecture checks, docs checks, doc gardening, evals, and quality scoring
- A CI workflow in [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) that runs the same harness remotely

## Project Structure

```text
.
├── AGENTS.md
├── ARCHITECTURE.md
├── docs/
│   ├── design-docs/
│   ├── exec-plans/
│   ├── generated/
│   ├── product-specs/
│   └── references/
├── scripts/
├── src/
├── tests/
└── .github/workflows/ci.yml
```

## Quick Start

Requirements:

- Node.js 24+
- npm 11+

Install and verify:

```bash
npm install
npm run verify
```

Run the demo app:

```bash
npm start
```

Then open:

- `http://localhost:3000/`
- `http://localhost:3000/health`
- `http://localhost:3000/api/metrics`

## Core Commands

```bash
npm run verify        # Full repository verification
npm run test          # Node test suite
npm run eval          # Observable acceptance checks
npm run lint:arch     # Architecture guardrails
npm run lint:docs     # Documentation guardrails
npm run docs:garden   # Report stale docs
npm run quality:score # Generate quality snapshot
```

## Design Principles

This template encodes a few practical rules that make AI coding workflows more reliable:

1. Keep the entry point small and stable.
2. Put durable knowledge into versioned repository files.
3. Enforce boundaries with code, not only with prose.
4. Validate observable outcomes, not just implementation claims.
5. Build cleanup and scoring into the steady state.

## Sample Architecture

The sample app uses a strict layered domain model:

```text
types -> config -> repo -> service -> runtime -> ui
```

Infrastructure concerns such as persistence, clock access, and telemetry are injected through `providers` from the app wiring layer.

This is intentionally simple. The point is not the demo feature itself, but to show a codebase shape that AI agents can navigate, verify, and modify safely.

## How To Use This Template

Copy this repository, then replace the sample product surface with your own domain logic while keeping the harness structure:

- keep `AGENTS.md` short
- evolve `docs/` into your system of record
- add or tighten architecture guardrails
- expand tests and evals around user-visible behavior
- keep quality and drift management automated

## Recommended GitHub Description

```text
An agent-native harness engineering starter with structured docs, layered architecture, executable guardrails, evals, and CI.
```

## Related Reading

- [Harness Engineering (OpenAI)](https://openai.com/zh-Hans-CN/index/harness-engineering/)
- [Execution plans for Codex (OpenAI Cookbook)](https://cookbook.openai.com/articles/codex_exec_plans/)
