# PR Review Playground

This repository is intentionally flawed and exists only to test PR review automation and dashboards.
It includes obvious bugs, missing tests, risky changes, and mixed concerns on purpose.

## Structure
- `src/auth/` auth and token helpers
- `src/payments/` payment and refund logic
- `src/orders/` order creation
- `src/utils/` shared utilities (logging, etc.)
- `tests/` thin test coverage (intentionally incomplete)
- `infra/` environment/config handling
- `.github/CODEOWNERS` per-folder code ownership

## How to create PRs for testing
1. Create a branch from `main`.
2. Make changes that touch a specific folder to trigger CODEOWNERS.
3. Keep some changes missing tests or add TODOs to trigger reviewer feedback.

## Suggested PRs for demo
Open PRs from these prepared branches:
- `feature/auth-token-refresh` auth token refresh flow with missing tests
- `bugfix/refund-rounding` refund rounding fix that introduces a regression
- `infra/change-env-defaults` default env/config tweaks that could break production
- `chore/logger-refactor` large refactor with mostly cosmetic changes

## Expected bot behavior
- Auto-assign reviewers based on CODEOWNERS
- Label risky changes (auth/payments/infra)
- Flag missing tests and TODOs
- Leave AI comments on suspicious logic changes

## Notes
- Do not treat this as production code.
- The bugs are intentional. Please do not fix them.
