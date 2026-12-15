# CHAINA Market

Prototype mobile marketplace for CHAINA GROUP CO. LTD. This first build stores profile and basket data locally on the device. It does not yet include a shared backend, real orders, payment gateway, or delivery integration.

## Build the Android debug APK

Install Node.js 22, Java 21, Android Studio, and Android SDK Platform 35 with Android build tools.

```sh
npm install
npm run android:debug
```

The checked-in `android/` project is already initialized; `npx cap add android` is only needed once when creating the native project. `npm run android:debug` builds the web app, runs `npx cap sync android`, then runs `./gradlew assembleDebug`.

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. To open the native project in Android Studio, open the `android/` directory.

The GitHub Actions workflow builds the debug APK on pushes to `main` and on manual runs. Download the `CHAINAapp-debug-apk` artifact from the workflow run.
