# Lina1209 DeepSeek Harness

**Android AI-workbench project by Lina1209 Mirror Studio.**

This repository is the home for a branded Android distribution of the open-source [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).

> **Status: preparation stage.** No APK is published from this repository yet. A successful GitHub Actions run and a real-device installation test are required before a build can be called ready.

## What we are building

- An Android app branded **Lina1209 Mirror Studio**.
- A local, on-device runtime for DeepSeek Harness (no root access).
- A clear first-run setup for the model provider/API key and runtime.
- A later desktop build, kept separate from the Android release.

## Android target

The current community Android implementation used for technical evaluation is [dphmoblie/deepseek-harness-android](https://github.com/dphmoblie/deepseek-harness-android). Its published documentation describes Android 8.0+ and 64-bit ARM (arm64-v8a) support, with several GB of free storage required. Compatibility must be checked on the target phone before installation.

The upstream DeepSeek Harness itself is a developer preview and may introduce breaking changes. See its [official repository](https://github.com/deepseek-ai/deepseek-harness) and [safety notice](https://github.com/deepseek-ai/deepseek-harness/blob/master/SAFETY.md).

## Important

- This is an independent community project, not an official DeepSeek product.
- The app will not include a shared API key. Each user must configure their own provider credentials.
- Never commit API keys, signing keys, keystores, passwords, or personal tokens.
- APKs will be published only after the source, bundled runtime, third-party notices, signing, and build provenance have been reviewed.
- Do not install APKs from unofficial mirrors. Use Releases in this repository once a verified build exists.

## Project links

- [Official DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
- [Android implementation being evaluated](https://github.com/dphmoblie/deepseek-harness-android)
- [Build and release plan](docs/ANDROID_BUILD_PLAN.md)
- [AI Work product specification and app/game creation roadmap](docs/AI_WORK_PRODUCT_SPEC.md)
- [Releases](https://github.com/Lina1209/Lina1209-DeepSeek-Harness/releases)

## License

The project-specific documentation and original files in this repository are provided under the MIT License. Imported components retain their own licenses and notices. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) before redistribution.
