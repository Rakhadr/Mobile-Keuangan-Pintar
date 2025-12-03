# 🚀 Deployment Guide: OCR Backend Fix

## 📋 Overview

File yang sudah diupdate:
- ✅ `ocr-backend-improved.py` - Support JSON + multipart formats

File untuk testing:
- ✅ `test-ocr-formats.sh` - Test script untuk verify kedua format

---

## 🔧 Deployment Steps

### Step 1: Upload File ke Server

```bash
# SSH ke server
ssh user@202.10.42.37

# Upload file yang sudah diupdate
# (Dari komputer lokal, buka terminal baru)
scp ocr-backend-improved.py user@202.10.42.37:/path/to/backend/
```

**Atau gunakan Git:**
```bash
# Di server
cd /path/to/backend
git pull origin main
```

---

### Step 2: Restart Backend Service

```bash
# SSH ke server
ssh user@202.10.42.37

# Kill existing process
pkill -f ocr-backend-improved.py

# Verify process killed
ps aux | grep ocr-backend

# Start backend dengan nohup (background)
cd /path/to/backend
nohup python3 ocr-backend-improved.py > backend.log 2>&1 &

# Verify backend running
ps aux | grep ocr-backend
```

---

### Step 3: Test Backend

**Dari komputer lokal:**

```bash
# Test health endpoint
curl http://202.10.42.37/health

# Test JSON format (mobile app format)
curl -X POST http://202.10.42.37/ocr \
  -H "Content-Type: application/json" \
  -d '{"image": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="}'

# Atau gunakan test script
./test-ocr-formats.sh
```

---

### Step 4: Test dengan Mobile App

**NO REBUILD NEEDED!** APK yang sudah ada bisa langsung digunakan.

1. Buka aplikasi di Android
2. Login
3. Pergi ke "Tambah Transaksi"
4. Tap "Scan Struk"
5. Ambil foto receipt atau pilih dari galeri
6. **Expected:** OCR berhasil, data transaksi terisi otomatis

---

## 🔍 Troubleshooting

### Backend tidak restart

```bash
# Check logs
tail -f /path/to/backend/backend.log

# Check port
netstat -tuln | grep 5000
# atau
lsof -i :5000
```

### Test JSON format gagal

```bash
# Verify Content-Type header
curl -v -X POST http://202.10.42.37/ocr \
  -H "Content-Type: application/json" \
  -d '{"image": "test"}'

# Should see in response headers:
# Content-Type: application/json
```

### Mobile app masih error

**Check di aplikasi:**
1. Settings → OCR Backend URL
2. Pastikan: `http://202.10.42.37`
3. Tidak ada `:5000` di akhir

**Check console logs:**
- Buka Android Studio Logcat
- Filter: "OCR" atau "Tesseract"
- Lihat error message

---

## 📊 Verification Checklist

- [ ] Backend file uploaded ke server
- [ ] Backend service restarted
- [ ] Health endpoint returns OK
- [ ] JSON format test passed
- [ ] File upload format still works (backward compatibility)
- [ ] Mobile app OCR berfungsi
- [ ] Transaction data terisi otomatis

---

## 🎯 What Changed

### Before (❌ Broken)
```python
# Only accepted file upload
if 'image' not in request.files:
    return error
```

### After (✅ Fixed)
```python
# Accepts both JSON and file upload
if 'application/json' in content_type:
    # Handle base64 from mobile app
    data = request.get_json()
    image = decode_base64(data['image'])
else:
    # Handle file upload (backward compatible)
    image = request.files['image']
```

---

## 💡 Benefits

✅ **No APK rebuild needed** - Fix di server saja
✅ **Backward compatible** - File upload masih berfungsi
✅ **Mobile app ready** - Langsung bisa digunakan
✅ **Flexible API** - Support multiple formats

---

## 📞 If Issues Persist

1. **Check backend logs:**
   ```bash
   tail -f backend.log
   ```

2. **Verify backend URL di app:**
   - Settings → OCR Backend URL
   - Should be: `http://202.10.42.37`

3. **Test with curl:**
   ```bash
   ./test-ocr-formats.sh
   ```

4. **Rollback if needed:**
   ```bash
   git checkout HEAD~1 ocr-backend-improved.py
   pkill -f ocr-backend-improved.py
   nohup python3 ocr-backend-improved.py > backend.log 2>&1 &
   ```
