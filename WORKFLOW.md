# Development & Release Workflow

## 1. Local Development Lifecycle
1. **Branch Creation**: Create a branch off `main` using descriptive naming:
   - `feature/<feature-name>`
   - `fix/<bug-name>`
   - `docs/<doc-update>`
2. **Implementation**: Build features adhering to [GUIDELINES.md](file:///c:/Users/Romi/Documents/code/web/soul/GUIDELINES.md).
3. **Local Testing**: Run automated test suites and verify code quality before pushing.

## 2. Pull Request & Review Process
1. Open a PR against `main`.
2. Ensure all automated CI checks in `.github/workflows/ci-cd.yml` pass.
3. Address peer review comments and approvals.
4. Merge using Squash & Merge with a conventional commit message.

## 3. Release & Deployment Workflow
1. Tag releases following Semantic Versioning (`vMAJOR.MINOR.PATCH`).
2. Release artifacts are verified and deployed through the automated pipeline.
