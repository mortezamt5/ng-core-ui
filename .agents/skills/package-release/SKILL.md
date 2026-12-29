---
name: package-release
description: Verify versioned APF tarballs and protected Artifactory releases.
---

# Package Release

Match package and changelog versions to the release tag. Build and verify the tarball, run the isolated peer-strict smoke test, and publish the verified artifact in the protected job. Common mistake is repacking in the publish job.

Read [the repository guidance](../../../docs/development/quality-gates.md) and [the relevant ADR](../../../docs/architecture/decisions/README.md) before changing contracts.
