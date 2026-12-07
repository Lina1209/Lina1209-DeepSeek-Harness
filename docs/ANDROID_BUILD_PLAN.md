# Android build plan

## Project goal

Create an independently maintained Android distribution branded **Lina1209 Mirror Studio**, based on the community Android implementation of DeepSeek Harness. The intended runtime is local Ubuntu/PRoot + Node.js + DeepSeek Harness; root access is not required.

## Pinned source

- Upstream: https://github.com/dphmoblie/deepseek-harness-android
- Initial integration commit: `78252c7e334c998343de53369eca69837d7062ca`
- Upstream license: MIT for the app source; bundled runtime components retain their own licenses.
- Official upstream Harness: https://github.com/deepseek-ai/deepseek-harness

The pin is deliberate. Do not build releases from a moving `main` branch. Update the pin only after reviewing upstream changes, security notes, dependencies, and third-party notices.

## Current verified preview pipeline

The repository now contains an Android CI workflow at `.github/workflows/android-apk.yml`. The successful main-branch preview run:

- Workflow run: [#47794754879](https://github.com/Lina1209/Lina1209-DeepSeek-Harness/actions/runs/47794754879)
- Source commit: `d5a28eec514529f24239eaf1490acbab58c6d402`
- Artifact: `dsh-harness-android-base-debug`
- APK inside the artifact: `app-debug.apk` (approximately 417 MiB)

The workflow completed its checks and built the Android Base debug APK. It applied Lina1209 branding, the restricted Base manifest profile, the ARM64 PRoot/runtime bundle, legal-notice verification, and the Android build/test steps.

The Android app now includes an initial Russian language option. This is not a complete translation: some secondary and longer strings remain in English.

## Current preview limitations

This artifact is a **debug/preview build**, not a production-signed stable release. It must not be described as a final distributable release.

The initial integration still needs:
- A unique Lina1209 application ID and verification of native/provider/deep-link references.
- A Lina1209-owned production signing key stored only in Actions secrets.
- Signature verification and a documented update/backup path.
- Final review of third-party notices and corresponding-source obligations for the exact packaged runtime.
- Additional real-device testing of installation, first-run setup, runtime startup, model setup, and basic chat.

The current Base profile intentionally removes selected broad permissions and integrations. It is a restricted profile, not a guarantee of Play certification or complete security.

## Production release gates

- The full source and all build inputs are pinned and reviewed.
- The package ID is unique to this distribution and native references are verified.
- The icon, splash screen and display name use Lina1209 Mirror Studio branding.
- API keys and signing material are never committed.
- Runtime archives and native libraries are verified against pinned SHA-256 digests.
- Third-party notices and corresponding-source obligations are complete.
- GitHub Actions builds the APK from source.
- APK signature, package ID, and SHA-256 are recorded.
- A real Android device test confirms installation, first-run setup, runtime startup, model setup, and basic chat.

## Device compatibility

The referenced upstream project documents Android 8.0+ and ARM64 (`arm64-v8a`) only, with several GB of free storage required. Check the target phone's CPU ABI and available storage before attempting installation. A 32-bit ARM device is not supported by the documented build.

## Product roadmap

The AI Work product specification describes future project creation, editor/workspace, plugin/tool expansion, agent workflows, GitHub operations, multiple model providers, app/game builds, and desktop support. These are roadmap goals, not features to claim as shipped until each has been implemented and tested.

See [AI Work product specification](AI_WORK_PRODUCT_SPEC.md) and [preview release notes](RELEASE_NOTES_v0.1.0-preview.md).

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
paths. The current workflow deliberately checks out upstream into a
subdirectory. Continue adapting the pipeline without weakening upstream
integrity, audit, or licensing checks.

Do not create a placeholder APK, omit the ARM64 runtime, reuse upstream
signing secrets, or mark a build successful based only on the web bundle.
