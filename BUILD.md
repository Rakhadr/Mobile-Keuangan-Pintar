# 📱 Panduan Build Mobile Keuangan Pintar

Dokumentasi lengkap untuk build dan deployment aplikasi Mobile Keuangan Pintar menggunakan Expo.

## 📋 Prasyarat

- Node.js (versi 18 atau lebih tinggi)
- npm atau yarn
- Expo CLI
- Untuk build Android: Akun Expo (gratis)
- Untuk build iOS: Akun Apple Developer (berbayar)

## 🚀 Setup Awal

### 1. Install Dependencies

```bash
cd Mobile-Keuangan-Pintar
npm install
```

### 2. Konfigurasi Backend URL

#### Jika Backend Dideploy di Server

Ketika backend OCR sudah dideploy di server (bukan localhost), Anda perlu mengkonfigurasi beberapa hal:

##### A. Update app.json dengan Environment Variables

Tambahkan konfigurasi backend URL di `app.json`:

```json
{
  "expo": {
    "extra": {
      "ocrBackendUrl": "https://your-server.com:5000",
      "eas": {
        "projectId": "your-project-id"
      }
    }
  }
}
```

##### B. Akses di Aplikasi

Backend URL bisa diakses melalui Settings Screen di aplikasi. User bisa mengubah URL backend melalui:
- **Menu Settings** → **OCR Backend URL**
- Masukkan URL server: `https://your-server.com:5000` atau `http://your-server-ip:5000`

##### C. Konfigurasi Server Backend

Pastikan server backend sudah dikonfigurasi dengan benar:

**1. CORS (Cross-Origin Resource Sharing)**

Backend Flask harus mengizinkan request dari aplikasi mobile:

```python
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})  # Untuk production, batasi origins
```

**2. HTTPS (Recommended untuk Production)**

Gunakan HTTPS untuk keamanan:
- Setup SSL certificate (Let's Encrypt gratis)
- Atau gunakan reverse proxy seperti Nginx/Apache dengan SSL
- Update URL di app menjadi `https://your-domain.com`

**3. Firewall & Port**

Pastikan port backend (default: 5000) terbuka:
```bash
# Contoh untuk Ubuntu/Debian
sudo ufw allow 5000/tcp
```

**4. Domain/IP Publik**

Backend harus accessible dari internet:
- Gunakan domain (recommended): `https://api.keuangan-pintar.com`
- Atau IP publik: `http://123.45.67.89:5000`
- Jangan gunakan `localhost` atau `127.0.0.1` untuk production

##### D. Testing Koneksi

Setelah deploy, test koneksi backend:

```bash
# Test dari terminal
curl -X POST https://your-server.com:5000/ocr \
  -F "image=@test-receipt.jpg"

# Atau gunakan browser
# Buka: https://your-server.com:5000/health (jika ada health endpoint)
```

##### E. Environment-Specific Configuration

Untuk berbagai environment (dev, staging, production):

**app.json:**
```json
{
  "expo": {
    "extra": {
      "ocrBackendUrl": {
        "development": "http://192.168.1.100:5000",
        "staging": "https://staging-api.keuangan-pintar.com",
        "production": "https://api.keuangan-pintar.com"
      }
    }
  }
}
```

**Akses di code:**
```typescript
import Constants from 'expo-constants';

const env = __DEV__ ? 'development' : 'production';
const backendUrl = Constants.expoConfig?.extra?.ocrBackendUrl?.[env];
```

##### F. Checklist Deploy Backend

Sebelum build aplikasi dengan backend production:

- [ ] Backend sudah dideploy dan running di server
- [ ] Port backend accessible dari internet
- [ ] CORS dikonfigurasi dengan benar
- [ ] HTTPS diaktifkan (recommended)
- [ ] Test endpoint `/ocr` berfungsi
- [ ] Firewall/security group mengizinkan traffic
- [ ] Domain/IP publik sudah dicatat
- [ ] Update URL di Settings aplikasi atau `app.json`

##### G. Contoh URL Backend

**Development (Local Network):**
```
http://192.168.1.100:5000
http://10.0.0.5:5000
```

**Production (Server):**
```
https://api.keuangan-pintar.com
https://ocr.keuangan-pintar.com
http://123.45.67.89:5000
```

**⚠️ Catatan Penting:**
- Jangan hardcode URL backend di source code
- Gunakan Settings screen untuk konfigurasi user
- Atau gunakan environment variables di `app.json`
- Untuk production, selalu gunakan HTTPS

## 🏃 Development Mode

### Jalankan di Development

```bash
# Start Expo development server
npm start
```

Setelah server berjalan, Anda bisa:
- Scan QR code dengan Expo Go app (Android/iOS)
- Tekan `a` untuk membuka di Android emulator
- Tekan `i` untuk membuka di iOS simulator
- Tekan `w` untuk membuka di web browser

### Platform-Specific Development

```bash
# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

## 📦 Build untuk Production

### Build Android (APK/AAB)

#### Opsi 1: Build APK (untuk distribusi langsung)

```bash
# Install EAS CLI jika belum
npm install -g eas-cli

# Login ke Expo account
eas login

# Konfigurasi EAS Build (pertama kali)
eas build:configure

# Build APK untuk Android
eas build --platform android --profile preview
```

APK akan tersedia untuk didownload setelah build selesai.

#### Opsi 2: Build AAB (untuk Google Play Store)

```bash
# Build AAB untuk production
eas build --platform android --profile production
```

**Catatan:** AAB (Android App Bundle) adalah format yang direkomendasikan untuk upload ke Google Play Store.

### Build iOS (IPA)

```bash
# Build untuk iOS (memerlukan Apple Developer Account)
eas build --platform ios --profile production
```

**Catatan:** Build iOS memerlukan:
- Apple Developer Account ($99/tahun)
- Sertifikat dan provisioning profile yang valid

### Build untuk Kedua Platform

```bash
# Build Android dan iOS sekaligus
eas build --platform all
```

## ⚙️ Konfigurasi Build (eas.json)

Buat file `eas.json` di root project untuk konfigurasi build:

```json
{
  "cli": {
    "version": ">= 5.2.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "android": {
        "buildType": "apk"
      },
      "distribution": "internal"
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

## 📱 Build Lokal (Tanpa EAS)

### Android APK Lokal

Jika ingin build APK secara lokal tanpa EAS:

```bash
# Install Android Studio dan setup Android SDK terlebih dahulu

# Eject dari Expo (PERINGATAN: tidak bisa di-undo)
npx expo prebuild

# Build dengan Gradle
cd android
./gradlew assembleRelease

# APK akan tersedia di:
# android/app/build/outputs/apk/release/app-release.apk
```

**⚠️ Peringatan:** Eject dari Expo akan mengubah struktur project dan Anda tidak bisa kembali ke managed workflow.

## 🔑 Signing APK/AAB

### Generate Keystore (Android)

```bash
# Generate keystore untuk signing
keytool -genkeypair -v -storetype PKCS12 -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000

# Simpan keystore dengan aman!
# Jangan commit ke git
```

### Konfigurasi Signing di EAS

```json
{
  "build": {
    "production": {
      "android": {
        "buildType": "aab",
        "credentialsSource": "local"
      }
    }
  }
}
```

## 🚀 Deployment ke Store

### Google Play Store (Android)

1. **Persiapan:**
   - Buat akun Google Play Console ($25 sekali bayar)
   - Siapkan AAB file dari build production
   - Siapkan screenshot, deskripsi, dan icon

2. **Upload:**
   ```bash
   # Submit ke Google Play Store menggunakan EAS
   eas submit --platform android
   ```

3. **Manual Upload:**
   - Login ke [Google Play Console](https://play.google.com/console)
   - Buat aplikasi baru
   - Upload AAB di bagian "Release" → "Production"
   - Lengkapi store listing
   - Submit untuk review

### Apple App Store (iOS)

1. **Persiapan:**
   - Akun Apple Developer ($99/tahun)
   - Siapkan IPA file dari build production
   - Siapkan screenshot, deskripsi, dan icon

2. **Upload:**
   ```bash
   # Submit ke App Store menggunakan EAS
   eas submit --platform ios
   ```

3. **Manual Upload:**
   - Login ke [App Store Connect](https://appstoreconnect.apple.com)
   - Buat aplikasi baru
   - Upload IPA menggunakan Transporter app
   - Lengkapi App Store listing
   - Submit untuk review

## 📲 Distribusi Internal (TestFlight/Internal Testing)

### Android Internal Testing

```bash
# Build untuk internal testing
eas build --platform android --profile preview

# Atau gunakan Google Play Internal Testing
# Upload APK/AAB ke Internal Testing track di Play Console
```

### iOS TestFlight

```bash
# Build dan submit ke TestFlight
eas build --platform ios --profile preview
eas submit --platform ios
```

## 🔧 Troubleshooting

### Build Gagal

```bash
# Clear cache dan rebuild
eas build --platform android --clear-cache

# Check build logs
eas build:list
eas build:view [BUILD_ID]
```

### Dependency Issues

```bash
# Clear node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Expo cache
npx expo start --clear
```

### Android Build Error

- Pastikan `app.json` sudah dikonfigurasi dengan benar
- Check versi Android SDK
- Pastikan package name unik

### iOS Build Error

- Pastikan bundle identifier unik
- Check Apple Developer account status
- Verifikasi provisioning profile

## 📊 Monitoring Build

```bash
# List semua build
eas build:list

# Check status build tertentu
eas build:view [BUILD_ID]

# Download build artifact
eas build:download [BUILD_ID]
```

## 🌐 Update Over-The-Air (OTA)

Expo mendukung OTA updates untuk perubahan JavaScript tanpa rebuild:

```bash
# Publish update
eas update --branch production --message "Bug fixes"

# Configure auto-updates di app.json
{
  "expo": {
    "updates": {
      "url": "https://u.expo.dev/[PROJECT_ID]"
    }
  }
}
```

## 📝 Checklist Sebelum Release

- [ ] Test aplikasi di device fisik (Android & iOS)
- [ ] Update versi di `app.json`
- [ ] Konfigurasi backend URL untuk production
- [ ] Test semua fitur (OCR, voice input, export, dll)
- [ ] Siapkan screenshot untuk store listing
- [ ] Tulis deskripsi aplikasi
- [ ] Siapkan privacy policy (wajib untuk store)
- [ ] Test payment/subscription jika ada
- [ ] Review permissions yang diminta
- [ ] Optimize ukuran APK/IPA

## 🔐 Environment Variables

Untuk menyimpan sensitive data (API keys, backend URL):

```bash
# Buat file .env
EXPO_PUBLIC_OCR_BACKEND_URL=https://your-backend.com
EXPO_PUBLIC_API_KEY=your-api-key

# Access di code
const backendUrl = process.env.EXPO_PUBLIC_OCR_BACKEND_URL;
```

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [Google Play Console](https://play.google.com/console)
- [App Store Connect](https://appstoreconnect.apple.com)
- [React Native Documentation](https://reactnative.dev/)

## 🆘 Support

Jika mengalami masalah:
1. Check [Expo Forums](https://forums.expo.dev/)
2. Baca [Troubleshooting Guide](https://docs.expo.dev/build-reference/troubleshooting/)
3. Check build logs di EAS dashboard
4. Hubungi tim development
