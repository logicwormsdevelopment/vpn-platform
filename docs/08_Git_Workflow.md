# Git Workflow

## Branches

- `main`: stable branch only.
- `develop`: optional later once active development starts.
- `feature/*`: new features and documentation work.
- `fix/*`: bug fixes.
- `hotfix/*`: urgent production fixes.
- `release/*`: release preparation.

## Current rule

Do not commit directly to `main`.

## Commit format

Use conventional commits:

```text
feat(scope): add feature
fix(scope): fix bug
docs(scope): update documentation
chore(scope): maintenance change
refactor(scope): restructure without behavior change
test(scope): add or update tests
```

Examples:

```text
docs(architecture): add VPN protocol decision record
feat(android): add VPN connection state manager
fix(ios): handle packet tunnel reconnect failure
chore(repo): add editor configuration
```

## Pull requests

Every meaningful change should be reviewed before merge.

PRs should include:

- Summary
- What changed
- Why it changed
- Risk
- Test evidence
- Documentation updated or not required

## Release tags

Use semantic versioning:

```text
v0.1.0
v0.2.0-beta
v1.0.0
v1.0.1
v1.1.0
```

## Documentation rule

If architecture or behavior changes, update docs in the same branch.
