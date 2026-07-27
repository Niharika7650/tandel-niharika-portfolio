# GitHub Branch Protection Guidance

To ensure `main` stays deployable and reviewed, enable branch protection rules in your GitHub repository settings:

1. Go to `Settings > Branches > Branch protection rules` and add a rule for `main`.
2. Recommended settings:
   - Require pull request reviews before merging (1 or 2 reviewers).
   - Require status checks to pass before merging: select the `CI` workflow checks (build, lint, test).
   - Require branches to be up to date before merging.
   - Dismiss stale pull request approvals when new commits are pushed.
   - Require signed commits (optional).
3. Protect admin privileges if desired, but ensure maintainers can still manage emergencies.

This will enforce CI and review discipline so production deploys from `main` are reliable.
