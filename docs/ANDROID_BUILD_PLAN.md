# Android build plan

## Decision and scope

The intended deliverable is a separately branded Android app for Lina1209 Mirror Studio that runs DeepSeek Harness locally without requiring root access. The official DeepSeek Harness CLI is a Node.js application; it is not, by itself, an Android APK.

For the Android runtime evaluation, this project currently references the community implementation `dphmoblie/deepseek-harness-android`. It packages an Ubuntu/PRoot userspace, Node.js, the Harness runtime, and an Android management interface. This is a third-party project, not an official DeepSeek Android app.

## Build requirements to verify

The referenced Android implementation documents these requirements:

- Android 8.0 (API 26) or newer.
- 64-bit ARM (`arm64-v8a`) device support; no 32-bit ARM build is documented.
- Several GB of free storage for the extracted Linux runtime and app data.
- JDK, Android SDK/NDK, CMake, Gradle, Node.js and pnpm versions pinned by the source project.
- PRoot runner binaries and a matching runtime manifest/root filesystem bundle, with hashes verified before packaging.

A device compatibility check and a full build from source are mandatory before publishing an APK.

## Branding work

Before a branded release can be built, the source must be adapted and reviewed for:

1. App display name: `Lina1209 Mirror Studio`.
2. A new application ID owned by this distribution, not the upstream package ID.
3. Original icon and splash artwork; do not reuse upstream artwork without permission.
4. Updated About, attribution, privacy and open-source notices.
5. A separate signing key generated for this distribution and stored only in GitHub Actions secrets.
6. No embedded shared API key or personal credentials.

## Release gates

A release is blocked until all of the following are true:

- Exact upstream commit/tag is pinned; no floating `main` branch in a release build.
- Full source and binary provenance is recorded.
- All MIT, GPL, AGPL and other third-party notices and corresponding-source obligations are reviewed.
- The Android package ID and branding are changed consistently.
- The build completes in GitHub Actions from source.
- The APK signature and SHA-256 are recorded.
- Installation, first-run setup, runtime startup, model configuration and basic chat are tested on a real Android device.

## Current status

Documentation and repository identity are initialized. The Android source has not yet been imported or adapted, no signing key has been created, no GitHub Actions APK build has been run, and no APK is available. These are deliberate release gates: a renamed third-party APK is not a branded source build.

## Next implementation step

Import the pinned Android source into a dedicated branch, preserve its complete license and provenance files, then apply the branding changes and add a build workflow. Only after that workflow produces a verifiable artifact should a Release be created.
