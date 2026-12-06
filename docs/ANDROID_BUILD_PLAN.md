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

## Verified upstream CI pipeline (pinned revision)

The pinned upstream revision contains a complete Android workflow at
`.github/workflows/android-build.yml`. Inspection confirms that the APK job
depends on three parallel jobs:

- **Fast checks:** web build, Chromium 74 compatibility checks, unit tests,
  lint, plugin/runtime smoke tests, dependency audits, and runtime packaging
  self-checks.
- **PRoot toolchain:** builds both `libdsh_proot.so` and
  `libdsh_proot_loader.so` from the pinned Operit2 toolchain and uploads the
  corresponding source archive.
- **ARM64 rootfs:** prepares the Linux ARM64 runtime, compiles the native
  `node-pty` module, smoke-tests the real runtime, verifies pinned Ubuntu,
  Node.js and Python inputs, stages build/network tools, and collects legal
  notices.

The final Android job installs the pinned Android toolchain, syncs Capacitor,
downloads the PRoot and rootfs artifacts, embeds the runtime and legal notices,
builds APKs, and verifies the embedded runtime. The upstream workflow also
contains a release-signing step tied to the upstream team's private keystore;
that signing configuration must **not** be copied or used for Lina1209 releases.

### Integration rule

The current Lina1209 repository is a bootstrap/configuration repository, not a
checkout of the full upstream source tree. The upstream workflow cannot simply
be copied into this repository unchanged: its scripts, Gradle project,
submodules, runtime profile, and build inputs are expected at repository-root
paths. The source-validation workflow deliberately checks out upstream into a
subdirectory. A production APK workflow must first establish a reproducible
source integration layout and then adapt the three build jobs and their
artifact paths without weakening upstream integrity, audit, or licensing
checks.

Do not create a placeholder APK, omit the ARM64 runtime, reuse upstream
signing secrets, or mark the build successful based only on the web bundle.
