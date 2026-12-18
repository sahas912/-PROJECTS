# Independent fork notes

## Origin

This repository is based on the Ivy Wallet source archive from the original `Ivy-Apps/ivy-wallet` project. The upstream README states that the original maintainers stopped maintaining the project on November 5, 2024.

This repository is an independent fork. It is not an official Ivy Wallet release and is not affiliated with or endorsed by the original maintainers.

## Preparation changes in this fork package

- Replaced the repository landing page with fork-specific build, status, privacy, and attribution information.
- Preserved the original README at `docs/UPSTREAM_README.md`.
- Removed the bundled debug keystore and its hard-coded password configuration. Local debug builds now use Android Gradle Plugin's standard debug signing behavior.
- Added ignore rules for keystores and local secrets.
- Replaced inherited automation workflows that referenced upstream services/secrets with a minimal CI workflow for unit tests, lint, and debug APK assembly.
- Removed the upstream-only CODEOWNERS assignment.
- Added security and contribution guidance for independent maintenance.

No new budgeting, transaction, reporting, or other end-user finance feature is claimed as part of this repository-preparation pass. The inherited application behavior should be regression-tested before distribution.

## Before publishing a release

1. Confirm the GPL-3.0 obligations and preserve all required upstream notices.
2. Review bundled artwork, fonts, and third-party assets for redistribution terms.
3. Replace the upstream Firebase configuration with a project you control, or disable integrations that should not be active in your fork.
4. Review the manifest's cleartext-traffic setting and all network destinations.
5. Run the complete test, lint, and build workflow on a machine with Android SDK access.
6. Test the APK on supported Android versions and verify import/export and backup behavior.
7. Configure your own signing key through protected local/CI secrets; never commit it.
