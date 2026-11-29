# Contribution Guidelines

## Branches

`<scope>/<short-name> -> dev -> main`

- Create branches from `dev` using a descriptive area prefix, for example `web/language-switcher`, `app/test`, `mobile/ios-setup`, or `ci/workflow-cleanup`.
  Prefixes are flexible; choose one that clearly identifies the work. Pull requests from these branches always target `dev`.
  - `web/` — the single-domain Next.js website at `.com`, with an `EN | PL` navigation switcher,
  - `app/` or `mobile/` — the Flutter package `paradox_mobile`, targeting iOS and Android only,
  - `ios/` and `android/` — platform-specific changes within `mobile/ios/` and `mobile/android/`.
- `dev` is the integration branch. `main` is the release branch; promote `dev` to `main` through a pull request after the changes are reviewed and verified.

## Merge

- Into `dev`: use **squash merge**, then delete the feature branch.
- From `dev` to `main`: use a **merge commit**, not squash.

## PR

- Title format: `<scope>: <concise summary>`. Allowed scopes: `web`, `mobile`, `ios`, `android`, `ci`, `chore`, `release`.
  Example: `web: add language switcher`. The CI workflow checks pull request titles.
- Keep pull requests focused on the relevant project area. Explain cross-area changes and their dependencies in the pull request description.
- Merge only after all required CI checks pass.

## Other

- `.gitattributes` enforces LF line endings. Preserve this convention and avoid commits that only change line endings.
- Open `paradox.code-workspace` in VS Code to work with the repository root, `web/`, and `mobile/` as separate folders.
- Keep the website on the single `.com` domain with the `EN | PL` navigation switcher. Do not add locale subdomains or extra routes without an agreed scope change.
- Keep Flutter support limited to iOS and Android; do not add web or desktop targets.

## Release

Tag a release commit on `main` with a version tag such as `v1.0.0`. The GitHub release workflow builds and publishes the Android APK.
