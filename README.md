Prototype mobile marketplace for CHAINA GROUP CO. LTD. This first build stores profile/cart data locally on the device. It does not yet include a shared backend, real orders, payment gateway, or delivery integration.
Build an Android APK
Install Node.js 22, Java 21, Android Studio and Android SDK.
Run npm install.
Run npx cap add android (only once).
Run npx cap sync android.
Open android/ in Android Studio, or run cd android && ./gradlew assembleDebug.
APK output: android/app/build/outputs/apk/debug/app-debug.apk.
A GitHub Actions workflow is included at .github/workflows/android.yml. Push this folder to a GitHub repository and run the workflow; download the CHAINAapp-debug-apk artifact from the Actions run