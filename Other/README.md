# 📁 Other Files - Backend & Deployment Scripts

Folder ini berisi file-file yang **tidak berhubungan langsung** dengan React Native mobile development, tapi berguna untuk backend dan deployment.

## 📋 Contents

### Backend Files
- **`ocr-backend-improved.py`** - Python Flask backend untuk OCR dengan Tesseract
- **`setup-backend.sh`** - Script untuk setup backend di server
- **`setup-vps.sh`** - Script untuk setup VPS server

### Testing Scripts
- **`test-backend.sh`** - Test koneksi ke backend OCR
- **`test-ocr-formats.sh`** - Test backend dengan JSON dan multipart formats
- **`start-emulator.sh`** - Script untuk menjalankan Android emulator

### Documentation
- **`DEPLOY_OCR_FIX.md`** - Deployment guide untuk OCR backend fix

## 🎯 Purpose

File-file ini dipisahkan dari root project untuk:
- ✅ Menjaga struktur project tetap clean
- ✅ Fokus pada mobile development di root folder
- ✅ Memudahkan deployment backend terpisah
- ✅ Tidak mengganggu React Native development workflow

## 🚀 Usage

### Backend Deployment
```bash
# Deploy backend ke server
cd Other
scp ocr-backend-improved.py user@server:/path/to/backend/
ssh user@server "cd /path/to/backend && python3 ocr-backend-improved.py"
```

### Testing
```bash
# Test backend connectivity
cd Other
./test-backend.sh

# Test OCR formats
./test-ocr-formats.sh
```

### Emulator
```bash
# Start Android emulator
cd Other
./start-emulator.sh
```

## 📝 Notes

- Backend files tetap bisa diakses untuk deployment
- Scripts tetap executable dan functional
- Documentation tetap tersedia untuk reference
- Tidak mempengaruhi mobile app build process
