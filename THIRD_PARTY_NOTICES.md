# Third-party notices

## Original Lina1209 project files

The original documentation, companion PWA code, styles, scripts and original SVG brand artwork authored in this repository are licensed under the MIT License in [LICENSE](LICENSE), unless a file says otherwise.

## Upstream Android and Harness components

The Android APK workflow checks out and builds a pinned upstream source revision. This repository does not relicense upstream code or bundled runtime components.

- [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) — upstream Harness project; consult its repository license.
- [DeepSeek Harness for Android](https://github.com/dphmoblie/deepseek-harness-android) — community Android implementation; its source and runtime components retain their own licenses.
- Bundled runtime/toolchain components may include PRoot, Operit2, Ubuntu, Node.js and other dependencies with their own licenses and corresponding-source obligations.
- Frontend and Android dependencies retain their respective licenses.

The Android Gradle build collects license texts into the APK's legal assets and fails if required materials are missing. Release publication still requires review of the exact pinned dependency inventory and the corresponding-source obligations for the shipped runtime.

## Important scope

The MIT license in this repository applies only to original files authored here. It does not replace, override, or relicense imported dependencies, binaries, upstream source, runtime images, or third-party assets. Preserve their original notices and comply with their licenses.
