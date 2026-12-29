# Quality gates

`pnpm check` runs Prettier, ESLint and Angular template lint, Stylelint, the production CSS/APF build, strict TypeScript and template checks, Vitest with coverage, package verification, and the production playground build. GitHub Actions also runs a frozen install, Playwright and axe, and the packed consumer with browser hydration. Hooks only format and lint staged files and validate the Conventional Commit message.

## Release verification

Run `pnpm build:production`, `pnpm release:verify v<version>`, `pnpm package:pack`, and `pnpm package:smoke <tarball> --browser`. The tag must match the package version and the changelog must have a matching entry. CI forwards the tested release tarball to the publish job.

Configure the GitHub environment `artifactory-release` with protected tag access, required reviewers, the `ARTIFACTORY_NPM_REGISTRY` variable containing the HTTPS npm repository URL, and the scoped `ARTIFACTORY_NPM_TOKEN` secret. The publish job creates a temporary npm config with credentials scoped to the registry host and repository path.

See the [dependency review workflow](dependency-strategy.md) for security and license checks.
