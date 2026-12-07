# Lina1209 DeepSeek Harness v0.4.7

**Планируемый первый подписанный публичный Android-релиз**

## Что входит

- Android Base build for ARM64 with the pinned Ubuntu/PRoot + Node runtime bundle.
- Initial Russian UI localization, with some secondary strings still falling back to English.
- Restricted Base manifest profile that removes selected broad permissions and device-control integrations.
- Lina1209 Mirror Studio branding and a dedicated Android application ID.
- CI verification of the runtime bundle, required legal materials and APK signing certificate.

## Release status

These notes are prepared for the stable release workflow. Do not publish this release until the signing secrets and certificate fingerprint are configured, the stable workflow passes, and the resulting APK is installed and tested on a real ARM64 Android device.

## Known limitations

- This is the initial Android Base product release; some secondary UI strings remain English.
- Plugins, AI Work agents, full code workspace, app/game generation, desktop support and additional model-provider adapters remain roadmap items until implemented and verified.
- The Base profile is a restricted permission profile, not a claim of Play certification.
- The app requires a separately configured model provider/API credential; API usage may be billed by the provider.

## Installation

Download the APK from the Assets section of the GitHub Release. Android may ask you to confirm installation from the browser or file manager. Review all permission prompts. Keep the keystore and release checksum available for future maintenance.
