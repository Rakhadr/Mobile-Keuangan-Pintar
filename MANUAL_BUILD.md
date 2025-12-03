# 🔨 Manual Build Android APK (Tanpa EAS)

Panduan untuk build APK Android secara lokal tanpa menggunakan Expo EAS Build.

## ⚠️ Peringatan

**IMPORTANT:** Proses ini akan **eject** dari Expo managed workflow ke bare workflow. Ini adalah **one-way operation** yang tidak bisa di-undo.

**Sebelum melanjutkan:**
- ✅ Backup project Anda
- ✅ Commit semua changes ke Git
- ✅ Pastikan Anda benar-benar perlu build manual (EAS Build lebih mudah)

---

## 📋 Prerequisites

### 1. Install Android Studio

Download dari: https://developer.android.com/studio

**Setup Android Studio:**
1. Install Android Studio
2. Buka Android Studio
3. Go to: **Settings → Appearance & Behavior → System Settings → Android SDK**
4. Install:
   - Android SDK Platform (API 33 atau lebih tinggi)
   - Android SDK Build-Tools
   - Android SDK Platform-Tools
   - Android SDK Command-line Tools

### 2. Setup Environment Variables

**macOS/Linux** - Edit `~/.zshrc` atau `~/.bash_profile`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

**Apply changes:**
```bash
source ~/.zshrc
```

**Verify:**
```bash
echo $ANDROID_HOME
adb --version
```

### 3. Install Java JDK

```bash
# macOS (menggunakan Homebrew)
brew install openjdk@17

# Verify
java -version
```

---

## 🚀 Build Process

### Step 1: Prebuild (Eject dari Expo)

```bash
# Generate native Android folder
npx expo prebuild --platform android

# Atau untuk clean prebuild
npx expo prebuild --clean
```

**Output:**
- Folder `android/` akan dibuat di root project
- File konfigurasi native Android

### Step 2: Update Gradle (Optional)

Edit `android/gradle.properties` jika perlu:
```properties
org.gradle.jvmargs=-Xmx2048m -XX:MaxMetaspaceSize=512m
android.useAndroidX=true
android.enableJetifier=true
```

### Step 3: Build APK

**Development Build (Debug):**
```bash
cd android
./gradlew assembleDebug

# APK location:
# android/app/build/outputs/apk/debug/app-debug.apk
```

**Production Build (Release):**
```bash
cd android
./gradlew assembleRelease

# APK location:
# android/app/build/outputs/apk/release/app-release.apk
```

### Step 4: Build AAB (untuk Google Play Store)

```bash
cd android
./gradlew bundleRelease

# AAB location:
# android/app/build/outputs/bundle/release/app-release.aab
```

---

## 🔑 Signing APK (Production)

### Generate Keystore

```bash
keytool -genkeypair -v -storetype PKCS12 \
  -keystore my-release-key.keystore \
  -alias my-key-alias \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000

# Simpan keystore di: android/app/my-release-key.keystore
```

**IMPORTANT:** Simpan keystore dengan aman! Jangan commit ke Git!

### Configure Signing

Edit `android/app/build.gradle`:

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file('my-release-key.keystore')
            storePassword 'YOUR_STORE_PASSWORD'
            keyAlias 'my-key-alias'
            keyPassword 'YOUR_KEY_PASSWORD'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

**Better approach (using gradle.properties):**

Edit `android/gradle.properties`:
```properties
MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=my-key-alias
MYAPP_RELEASE_STORE_PASSWORD=your_store_password
MYAPP_RELEASE_KEY_PASSWORD=your_key_password
```

Edit `android/app/build.gradle`:
```gradle
signingConfigs {
    release {
        storeFile file(MYAPP_RELEASE_STORE_FILE)
        storePassword MYAPP_RELEASE_STORE_PASSWORD
        keyAlias MYAPP_RELEASE_KEY_ALIAS
        keyPassword MYAPP_RELEASE_KEY_PASSWORD
    }
}
```

---

## 📱 Install APK

### Via USB (ADB)

```bash
# Enable USB debugging on Android device
# Connect device via USB

# Install APK
adb install android/app/build/outputs/apk/release/app-release.apk

# Or for debug
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

### Via File Transfer

1. Copy APK ke device (email, cloud storage, etc.)
2. Buka APK di device
3. Allow "Install from Unknown Sources" jika diminta
4. Install

---

## 🔧 Troubleshooting

### Build Failed - SDK not found

```bash
# Set ANDROID_HOME
export ANDROID_HOME=$HOME/Library/Android/sdk

# Verify
echo $ANDROID_HOME
```

### Build Failed - Java version

```bash
# Check Java version (needs JDK 11 or 17)
java -version

# Install correct version
brew install openjdk@17
```

### Gradle Build Error

```bash
# Clean build
cd android
./gradlew clean

# Rebuild
./gradlew assembleRelease
```

### Out of Memory

Edit `android/gradle.properties`:
```properties
org.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=1024m
```

---

## 📊 Build Comparison

| Method | Pros | Cons |
|--------|------|------|
| **EAS Build** | ✅ Easy<br>✅ Cloud-based<br>✅ No local setup | ❌ Requires internet<br>❌ Build queue |
| **Manual Build** | ✅ Full control<br>✅ Offline<br>✅ Faster iteration | ❌ Complex setup<br>❌ Eject required<br>❌ Maintain native code |

---

## 🎯 Recommended Workflow

**For most cases:** Use **EAS Build**
```bash
eas build --platform android --profile preview
```

**Use manual build when:**
- Need custom native modules
- Offline development
- CI/CD integration
- Full control over build process

---

## 📝 Post-Prebuild Structure

```
Mobile-Keuangan-Pintar/
├── android/              # ← Generated native Android code
│   ├── app/
│   ├── gradle/
│   ├── build.gradle
│   └── gradlew
├── src/
├── App.tsx
└── package.json
```

---

## 🔄 Updating After Prebuild

Setelah prebuild, untuk update dependencies:

```bash
# Update native dependencies
npx expo prebuild --clean

# Rebuild
cd android
./gradlew assembleRelease
```

---

## 🆘 Need Help?

- [Expo Prebuild Docs](https://docs.expo.dev/workflow/prebuild/)
- [React Native Android Build](https://reactnative.dev/docs/signed-apk-android)
- [Android Studio Guide](https://developer.android.com/studio/build)
