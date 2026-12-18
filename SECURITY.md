# Security policy

## Scope

This is an independently maintained fork of Ivy Wallet. Security fixes and reports should be directed to the maintainer of the repository where the issue was found; this fork is not monitored by the original Ivy Wallet maintainers.

## Reporting a vulnerability

Please do not publish exploitable details in a public issue. Use GitHub's **Report a vulnerability** feature (Security tab) if it is enabled for this repository. Otherwise, contact the repository owner privately before public disclosure.

Include the affected version/commit, Android version, steps to reproduce, expected impact, and any proof-of-concept that can be shared safely. Do not include real financial records, credentials, or personal data.

## Security-sensitive configuration

- Never commit `.jks`, `.keystore`, signing passwords, access tokens, or local environment files.
- Replace inherited Firebase configuration before distributing a fork build.
- Review cleartext network traffic and Firebase/Firestore security rules before production use.
- Keep dependencies and Android build tooling updated as part of ongoing maintenance.
