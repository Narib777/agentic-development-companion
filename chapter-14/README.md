# Chapter 14: CI/CD Integration - Companion Code

Code examples extracted from Chapter 14 of *Agentic Development: The Complete Guide to AI-Assisted Coding* (Second Edition).

## Files

| File | Description | Language |
|------|-------------|----------|
| `01-quality-checks.yml` | Node.js quality workflow with parallel lint, type-check, test, and build jobs | GitHub Actions YAML |
| `02-quality-checks-ios.yml` | iOS/Swift quality workflow with Xcode build-and-test and SwiftLint | GitHub Actions YAML |
| `03-quality-checks-python.yml` | Python quality workflow with ruff, mypy, pytest, and multi-version matrix | GitHub Actions YAML |
| `04-deploy-staging.yml` | Automatic staging deployment on merge to develop, with health check and retry | GitHub Actions YAML |
| `05-deploy-production.yml` | Tag-based production deployment with semver validation and GitHub Release creation | GitHub Actions YAML |
| `06-deployment-guardrails.yml` | Safety interlock, canary deployment, and automatic rollback patterns (snippets) | GitHub Actions YAML |
| `07-dependabot-auto-merge.yml` | Auto-merge for Dependabot PRs based on update type (patch/minor/major) | GitHub Actions YAML |
| `08-emergency-hotfix.yml` | Manual-trigger emergency deployment with incident record creation | GitHub Actions YAML |
| `09-rollback.yml` | Manual-trigger rollback to a tagged version with health verification | GitHub Actions YAML |
| `10-migration-deploy.yml` | Database migration safety pattern with size checks and timeout handling (snippet) | GitHub Actions YAML |
| `11-adr-template.md` | Architecture Decision Record template for documenting CI/CD decisions | Markdown |
| `12-adr-example-cicd.md` | Example ADR: Dual-Layer Quality Gate Architecture decision | Markdown |

## Prerequisites

- A GitHub repository with Actions enabled
- Branch protection rules configured on main/production branches
- GitHub Secrets configured for deployment tokens (`STAGING_DEPLOY_TOKEN`, `PRODUCTION_DEPLOY_TOKEN`)
- For iOS workflows: macOS runner access (GitHub-hosted or self-hosted)

## Usage Notes

These files are teaching examples. Before using in production:

1. Replace placeholder URLs (`staging.example.com`, `api.example.com`) with your actual endpoints
2. Replace placeholder script names (`npm run deploy:staging`) with your deployment commands
3. Configure GitHub Environments (staging, production, production-emergency) with appropriate protection rules
4. Set up required status checks in branch protection to match your workflow job names
5. Add notification integrations (Slack, email) where indicated by comments

## File Placement

All `.yml` files should be placed in your repository's `.github/workflows/` directory:

```
your-repo/
  .github/
    workflows/
      quality.yml              # from 01-quality-checks.yml
      deploy-staging.yml       # from 04-deploy-staging.yml
      deploy-production.yml    # from 05-deploy-production.yml
      dependabot-auto-merge.yml # from 07-dependabot-auto-merge.yml
      emergency-hotfix.yml     # from 08-emergency-hotfix.yml
      rollback.yml             # from 09-rollback.yml
  docs/
    decisions/
      ADR-template.md          # from 11-adr-template.md
```

## Related Chapters

- **Chapter 7:** Testing with AI Assistance (test strategies that feed into CI quality gates)
- **Chapter 8:** Build Automation (local build tooling that CI extends)
- **Chapter 13:** Cloud Infrastructure (deploying infrastructure through these pipelines)
- **Chapter 15:** Building Project-Specific AI Systems (CI/CD as part of project systems)
