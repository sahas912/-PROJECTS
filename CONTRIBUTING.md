# Contributing

Thank you for considering a contribution to this independent Ivy Wallet fork.

## Before opening a pull request

1. Check existing issues and discussions to avoid duplicate work.
2. Keep changes focused and explain the user problem they solve.
3. Preserve the existing modular architecture and Kotlin/Compose conventions.
4. Add or update tests for behavior changes.
5. Do not commit credentials, signing keys, personal finance data, or local configuration.

## Local verification

Use JDK 17 and run the relevant checks from the repository root:

```bash
./gradlew testDebugUnitTest
./gradlew lintDebug
./gradlew assembleDebug
```

If a check cannot be run locally, mention that clearly in the pull request.

## Pull requests

Include:

- A concise description of the change and its motivation.
- Screenshots or a short recording for UI changes.
- Tests added or updated.
- Any migration, compatibility, privacy, or security implications.

By submitting a contribution, you agree that it will be distributed under the repository's GPL-3.0 license, subject to applicable rights and notices.
