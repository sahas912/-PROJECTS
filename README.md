# Ivy Wallet — Personal Finance & Expense Management

> Independent community fork of the original Ivy Wallet Android application. This repository is not affiliated with, endorsed by, or maintained by the original Ivy Wallet team.

Ivy Wallet is an open-source Android money manager for manually tracking income, expenses, accounts, budgets, and personal financial activity. The original application is built with Kotlin and Jetpack Compose and uses a modular Gradle architecture.

## Project status

The upstream project announced that it was no longer maintained by its original developers as of November 5, 2024. This repository is a community-maintained fork intended for learning, maintenance, and independent development. No claim is made that this fork is an official continuation.

The source code and original project materials are preserved with their existing attribution and licensing. See [FORK_MAINTENANCE.md](FORK_MAINTENANCE.md) for fork-specific notes and [docs/UPSTREAM_README.md](docs/UPSTREAM_README.md) for the original README as received in the source archive.

## Core capabilities in the inherited codebase

- Manual income and expense tracking
- Multiple accounts and account balances
- Categories and budgets
- Transactions, planned payments, and loans
- Reports and spending visualizations
- Search and data import
- Exchange-rate functionality
- Home-screen widgets
- Customization and settings

These are inherited project capabilities; this fork does not claim that new finance features have been added in this preparation pass.

## Technology

- **Language:** Kotlin
- **UI:** Jetpack Compose and Material 3
- **Architecture:** Multi-module Gradle project
- **Persistence:** Room and DataStore
- **Dependency injection:** Hilt
- **Async:** Kotlin Coroutines and Flow
- **Networking:** Ktor
- **Testing:** JUnit, Kotest, Paparazzi
- **Build:** Gradle Kotlin DSL

## Requirements

- Android Studio compatible with Android Gradle Plugin 8.10.1
- JDK 17
- Android SDK platforms and build tools required by the project (compile SDK 35; target SDK 36)

## Build locally

1. Clone or download this repository.
2. Open the project root in Android Studio and allow Gradle sync to finish.
3. Ensure JDK 17 is selected under **Settings → Build, Execution, Deployment → Build Tools → Gradle**.
4. Connect an Android device or create an emulator.
5. Run the `app` configuration, or use the commands below.

From the project root:

```bash
# Run local unit tests
./gradlew testDebugUnitTest

# Run Android lint
./gradlew lintDebug

# Build a debug APK
./gradlew assembleDebug
```

On Windows, use `gradlew.bat` instead of `./gradlew`.

The debug build uses Android Gradle Plugin's standard local debug signing configuration. No debug keystore is included in this repository.

## Release signing

A release build requires your own signing keystore. Never commit a keystore or passwords. Configure the following environment variables in your local shell or CI secret store:

- `SIGNING_STORE_PASSWORD`
- `SIGNING_KEY_ALIAS`
- `SIGNING_KEY_PASSWORD`

Place your private release keystore at the path expected by the release configuration (`sign.jks` in the repository root), and keep it untracked. Release signing is not configured for public CI in this fork.

## Firebase configuration

The inherited project includes `app/google-services.json` from the upstream source. It references the upstream Firebase project and should not be assumed to belong to this fork. Before publishing a distributable build, configure your own Firebase project and replace this file, or disable the relevant Firebase integrations after reviewing their code paths. Firebase client configuration is not a substitute for server-side access controls; restrict API keys and Firebase rules in the provider console.

## Privacy and security notes

- The application is a manual finance tracker; review data storage, backup, network, and export behavior before using it with sensitive financial information.
- The manifest currently declares `android:usesCleartextTraffic="true"`. This setting is retained from upstream to avoid silently changing network behavior. Review all network endpoints and remove cleartext traffic support if it is not required before distributing a production build.
- `android:allowBackup="false"` is set in the inherited manifest. Verify this remains appropriate for your intended backup/export experience.
- Report security issues privately where possible; see [SECURITY.md](SECURITY.md).

## Continuous integration

The included GitHub Actions workflow runs unit tests, Android lint, and a debug APK build on pushes and pull requests. It does not publish releases, upload builds to third-party services, or require signing secrets.

## License and attribution

This project is distributed under the **GNU General Public License v3.0**. See [LICENSE](LICENSE). Derivative distributions must comply with the GPL-3.0 terms, including providing corresponding source code and preserving applicable notices.

Original project: [Ivy-Apps/ivy-wallet](https://github.com/Ivy-Apps/ivy-wallet). This fork retains upstream code and attribution. Please review the upstream license and notices before redistributing assets or other bundled materials.

## Disclaimer

This application is provided "as is", without warranty. It is a personal finance tracking tool, not a bank, payment processor, tax adviser, or investment adviser. Verify your records independently and do not rely on it as the sole record of financial obligations.
