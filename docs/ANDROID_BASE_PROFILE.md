# Lina1209 Mirror Studio — Android Base profile

The workflow `.github/workflows/android-apk.yml` has a manual `build_profile` input:
- `full` (default): upstream manifest and feature set; existing PR artifact behavior is preserved.
- `base`: applies `scripts/apply-base-profile.mjs` after Capacitor sync, before Gradle packaging.

## What Base removes from the APK manifest

- Installed-app enumeration permissions (`QUERY_ALL_PACKAGES`, `GET_INSTALLED_APPS`).
- Shizuku provider, user service, and discovery declarations.
- The app's Accessibility automation service.
- Overlay-ball and virtual-display services/activity.
- All-files access and broad media/storage read permissions; users must choose files through Android's file picker / SAF.
- Package-install request permission and boot-recovery receiver/permission.

## What Base retains

Internet/network access, wake lock, the Harness foreground keep-alive service, core Harness activities, the embedded Ubuntu/Node runtime, and normal content/file sharing entry points.

## Important limitations

This is a restricted-manifest test profile, not a Play-Store compliance certification. Removing Android components from the manifest does not yet hide every related control in the upstream web UI. Controls for Shizuku, accessibility automation, overlay, virtual display, broad storage, and app enumeration may still be visible but cannot work in Base. The app-level capability-aware UI should be completed before treating Base as a polished end-user release.

The profile cannot guarantee that Play Protect will stop warning. Only a fresh device-side Play Protect scan can establish that. Do not disable Play Protect or bypass its warning.

## Build

GitHub → Actions → **Android CI (build + verify)** → **Run workflow**:
1. Select branch `main`.
2. Keep release type at `preview` (this builds an unsigned debug APK; it does not require release-signing secrets).
3. Set `build_profile` to `base`.
4. Run the workflow and wait for all required jobs to finish.
5. Download artifact `dsh-harness-android-base-debug`.

The original Full build remains the default and is not modified by the Base manifest transformation.
