# Dependency and license strategy

Pin the compatibility matrix in `package.json` and `pnpm-lock.yaml`. Review weekly Dependabot updates and `pnpm outdated` against compiler, runner, and peer compatibility. When updating Angular or Spartan, rerun the strict tarball install and, for Spartan, regenerate a component in scratch and compare the source and notices.

Use `pnpm audit` for the workspace and `pnpm audit --prod` for runtime dependencies. Review production advisories before publishing. Track dev-tool findings by their dependency path and review the upstream release before forcing a major transitive change. The workspace and consumer currently pin two pre-release WASM transitive versions to satisfy the upstream runtime peer range under strict installs.

Use `pnpm licenses list --prod` and inspect the built package's dependency closure and copied-source notices on release. To find unused dependencies, compare direct imports with the workspace manifest and use `pnpm why <name>` for each candidate. Include Angular builder config, CLI schematics, testing adapters, and CSS tooling in the review. Remove a candidate only after a frozen install and the package gates pass.
