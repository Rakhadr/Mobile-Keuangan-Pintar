# 📁 Project Structure - Mobile Keuangan Pintar

Struktur project yang sudah dirapikan untuk fokus pada React Native mobile development.

## 📂 Root Directory Structure

```
Mobile-Keuangan-Pintar/
├── src/                    # Source code React Native
├── assets/                 # Images, icons, fonts
├── Other/                  # Backend & deployment files (non-mobile)
├── App.tsx                 # Main app component
├── app.json                # Expo configuration
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── eas.json                # EAS Build config
└── BUILD.md                # Build instructions
```

## 📱 Mobile Development Files (Root)

**Core Files:**
- `App.tsx` - Main application entry point
- `app.json` - Expo & build configuration
- `package.json` - NPM dependencies
- `tsconfig.json` - TypeScript configuration
- `eas.json` - EAS Build profiles

**Source Code:**
- `src/` - All React Native source code
  - `components/` - Reusable components
  - `screens/` - App screens
  - `services/` - API & business logic
  - `navigation/` - Navigation setup
  - `constants/` - Theme, colors, etc.

**Documentation:**
- `BUILD.md` - Build & deployment guide
- `DEPLOYMENT_SUCCESS.md` - Deployment notes
- `ICON_UPDATE.md` - Icon update guide
- `UPDATE_BACKEND.md` - Backend update notes

## 🔧 Backend & Deployment Files (Other/)

**Moved to `Other/` folder:**
- `ocr-backend-improved.py` - Python Flask OCR backend
- `setup-backend.sh` - Backend setup script
- `setup-vps.sh` - VPS setup script
- `test-backend.sh` - Backend connectivity test
- `test-ocr-formats.sh` - OCR format testing
- `start-emulator.sh` - Android emulator launcher
- `DEPLOY_OCR_FIX.md` - OCR deployment guide

**Why separated?**
- ✅ Clean root directory for mobile development
- ✅ Backend files tidak mengganggu React Native workflow
- ✅ Easier to deploy backend separately
- ✅ Better project organization

## 🚀 Quick Start

### Mobile Development
```bash
# Install dependencies
npm install

# Start Expo dev server
npm start

# Run on Android
npm run android

# Build APK
eas build --platform android --profile preview
```

### Backend & Testing
```bash
# Test backend
cd Other
./test-backend.sh

# Start emulator
./start-emulator.sh
```

## 📝 Notes

- All mobile development files remain in root
- Backend files organized in `Other/` folder
- No changes to functionality, just better organization
- Git tracks all files including `Other/` folder
