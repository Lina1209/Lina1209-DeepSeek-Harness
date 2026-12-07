# Stable release checklist

The public stable release is not ready until every required item below is verified.

## Signing and identity

- [ ] Generate a new Lina1209-owned signing keystore locally.
- [ ] Keep the keystore and password in a secure offline backup.
- [ ] Add GitHub Actions secrets `DSH_KEYSTORE_BASE64` and `DSH_KEYSTORE_PASSWORD`.
- [ ] Add the public certificate fingerprint as Actions variable `DSH_CERT_SHA256`.
- [ ] Confirm the unique package ID `com.lina1209.mirrorstudio`.
- [ ] Confirm the APK signature fingerprint matches the Lina1209 certificate.
- [ ] Record the APK SHA-256 checksum.

## Build and quality

- [ ] Run Android CI from `main` with release type `stable` and profile `base`.
- [ ] Confirm all fast checks, PRoot, ARM64 runtime, legal bundle, Android build and APK verification jobs pass.
- [ ] Install on a real ARM64 Android device.
- [ ] Test first launch, runtime setup, provider setup and basic chat.
- [ ] Confirm the new package installs beside the earlier upstream-ID preview and does not overwrite it.
- [ ] Review storage requirements and permission prompts.

## Legal and publication

- [ ] Review the exact third-party notices bundled into the APK.
- [ ] Confirm all upstream licenses and source-distribution obligations are met.
- [ ] Publish the GitHub Release only after the signed APK is verified.
- [ ] Attach the APK and SHA-256 checksum.
- [ ] Publish matching release notes and update the website download link.

A successful CI run alone is not a substitute for the real-device and legal release gates.
