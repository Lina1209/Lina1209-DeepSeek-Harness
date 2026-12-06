# Android build plan

## Project goal

Create an independently maintained Android distribution branded **Lina1209 Mirror Studio**, based on the community Android implementation of DeepSeek Harness. The intended runtime is local Ubuntu/PRoot + Node.js + DeepSeek Harness; root access is not required.

## Pinned source

- Upstream: https://github.com/dphmoblie/deepseek-harness-android
- Initial integration commit: `78252c7e334c998343de53369eca69837d7062ca`
- Upstream license: MIT for the app source; bundled runtime components retain their own licenses.
- Official upstream Harness: https://github.com/deepseek-ai/deepseek-harness

The pin is deliberate. Do not build releases from a moving `main` branch. Update the pin only after reviewing upstream changes, security notes, dependencies, and third-party notices.

## Current automated step

`.github/workflows/upstream-source-check.yml` checks out the pinned upstream source and its submodules, applies the project branding labels, installs locked dependencies, builds the web shell, runs unit tests, and runs lint. This is a source-validation workflow; it does **not** yet produce an APK.

The branding script currently changes only the visible app name and web page title. The upstream Android application ID remains unchanged during this first validation stage to avoid breaking native package references. A unique application ID, icon, splash screen, and complete attribution pass are required before a distributable branded release.

## Full APK build requirements

1. ARM64 PRoot runner and loader built from the pinned Operit2 toolchain, with hashes and corresponding source.
2. Ubuntu 24.04 ARM64 root filesystem with pinned Node.js and `@deepseek-ai/dsh` runtime.
3. Android-adapted Harness web frontend and runtime plugin profile.
4. Android SDK 35, NDK 27.1.12297006, CMake 3.22.1, JDK 23, and Gradle 8.11.1.
5. Complete third-party license and corresponding-source material.
6. A new Lina1209-owned signing key, stored only in repository Actions secrets.

The upstream build documentation is in `docs/android.md` and `THIRD_PARTY_NOTICES.md`. Do not reuse the upstream team's signing key or their signed APK.

## Release gates

- The full source is pinned and reviewed.
- The package ID is unique to this distribution and native references are verified.
- The icon and display name use Lina1209 Mirror Studio branding.
- API keys and signing material are never committed.
- Runtime archives and native libraries are verified against pinned SHA-256 digests.
- Third-party notices and corresponding-source obligations are complete.
- GitHub Actions builds the APK from source.
- APK signature, package ID, and SHA-256 are recorded.
- A real Android device test confirms installation, first-run setup, runtime startup, model setup, and basic chat.

## Device compatibility

The referenced upstream project documents Android 8.0+ and ARM64 (`arm64-v8a`) only, with several GB of free storage required. Check the target phone's CPU ABI and available storage before attempting installation. A 32-bit ARM device is not supported by the documented build.

## Status

The repository contains project documentation, and the source-validation workflow is being added. No branded APK is available yet. A successful web validation is not an APK build or a real-device test.
