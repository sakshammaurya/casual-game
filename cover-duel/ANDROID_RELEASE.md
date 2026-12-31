# Android release preparation

This is a playable development build, not a submitted or signed Google Play release.

## Build locally

Requires Node 22+, Android Studio, its Java 21 runtime, Android SDK 36, and an emulator or USB Android device. The host has Java 17; use the Docker workflow below for the installed Java 21 / Android SDK 36 environment. Native compilation succeeded in Docker. Physical-device testing remains outstanding.

```sh
npm ci
npm run android:sync
npm run android:open
```

The checked-in Capacitor project is `android/`. Application ID: `com.sakshammaurya.coverduel` (confirm ownership before first publication). Minimum SDK 24; target/compile SDK 36. All game assets are bundled for offline play; no external asset CDN is needed. Do not commit keystores or local SDK paths.

## Before submission

1. Test on physical low/mid/high-end devices: input latency, simultaneous joystick/fire, lifecycle pause/resume, audio, portrait/landscape, thermal behavior, and sustained FPS. Browser software-rendering timing is not a phone benchmark.
2. Review the motion scrubber and live gameplay. Numeric grip/rigidity checks do not establish natural animation. This remains procedural game animation, not a photorealistic simulation. Wall destruction after four hits is a game rule.
3. Confirm commercial redistribution rights for the embedded Soldier/Mixamo asset; attribution alone is not a commercial licensing clearance. Replace the generated Capacitor launcher/splash artwork with final branded assets.
4. In Android Studio, create a signed **Android App Bundle** and retain the upload key securely. Run Play's pre-launch report/internal testing. A native debug APK and unsigned release bundle have been built and verified in Docker; device testing and release signing remain outstanding.
5. In your Play Console account, complete the store listing, screenshots, age/content rating (shooting combat), target audience, Data safety and a hosted privacy policy. Verify declarations against the final build and any later analytics/ads SDKs. Meet any account-specific testing requirements.
6. Review the final release, then submit it from your account. No Play Console access, signing credentials, store upload, or public release was performed in this task.

References: [Capacitor Android](https://capacitorjs.com/docs/android), [Google Play target SDK requirements](https://developer.android.com/google/play/requirements/target-sdk), [Play Console](https://play.google.com/console/).

## Current gameplay

Solo mobile mode defaults to a third-person follow camera with analog joystick and jump/crouch/fire buttons. Tap Camera to switch to the full-field view. The camera uses auto-facing/auto-aim toward the opponent; it is not a free-look aiming system. Desktop local multiplayer retains the whole-field camera and both keyboard schemes.

Shots travel at 240 m/s with 9.81 m/s² gravity, swept collisions and brief visual tracers. Penetration damage and wall durability remain simplified gameplay rules. React to the opponent's turn and move to cover before the shot; bullets no longer travel slowly enough to dodge after firing.

## Build in Docker (Windows)

Docker Desktop must be running with Linux containers. From the `cover-duel` folder:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/build-android.ps1
```

The build installs Java 21, Node 22, Android platform 36, build tools and project dependencies inside Docker. It accepts the Android SDK licenses for the requested development environment. The first build downloads the toolchain; subsequent builds reuse Docker layers and npm/Gradle caches. No Android Studio or host Java installation is needed for compilation.

Outputs are exported to `out/android/`:

- `cover-duel-debug.apk`: debug-signed APK for device testing, not a store release.
- `cover-duel-release-unsigned.aab`: release bundle requiring your upload-key signature before Play submission.
- APK signature verification, package metadata, SHA-256 checksums, Android lint and unit-test reports.

The build runs JavaScript tests, production bundling, Capacitor sync, Android compilation, Android unit tests and lint. It does not run a phone/emulator or publish anything. SDK package versions are explicit in `docker/Dockerfile.android`; base images are pinned to the digests used for this build.

## Verified build — 2026-12-31

Docker build succeeded: 16 JavaScript tests; production bundling; assembleDebug; bundleRelease; the generated Android unit test (1 passed); and Android lint. App lint reports 17 warnings, chiefly template icons/resources, dependency updates and manifest ordering. Capacitor also has an upstream lint baseline; this is not a zero-warning release certification.

The exported APK signature verifies (v2), the artifact SHA-256 checksums match, and both archives include the game page and soldier model. The AAB has no upload-key signature. No phone/emulator run was performed. See out/android/lint-report.html and apk-verification.txt for details.
