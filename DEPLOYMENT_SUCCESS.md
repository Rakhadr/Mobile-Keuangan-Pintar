# ✅ Backend OCR Berhasil Dideploy!

## 🎉 Informasi Deployment

**Backend URL:** `http://202.10.42.37:5000`  
**Status:** ✅ Running 24/7 di VPS Rumahweb  
**Server:** Jakarta, Indonesia

---

## 📱 Update yang Sudah Dilakukan

### 1. Konfigurasi Default Backend

File [`app.json`](file:///Users/fibr-mac/Downloads/KULIAH/new/Mobile-Keuangan-Pintar/app.json) sudah diupdate dengan URL backend production:

```json
"extra": {
  "ocrBackendUrl": "http://202.10.42.37:5000",
  "eas": {
    "projectId": "9d603295-6d6d-4543-aaa4-92a82b7058c9"
  }
}
```

### 2. Auto-Initialize Backend

File [`AppNavigator.tsx`](file:///Users/fibr-mac/Downloads/KULIAH/new/Mobile-Keuangan-Pintar/src/navigation/AppNavigator.tsx) sudah diupdate untuk otomatis menggunakan backend URL dari `app.json` jika user belum set manual.

**Artinya:** Aplikasi akan otomatis menggunakan backend production Anda tanpa perlu setting manual!

---

## 🚀 Cara Test Backend

### Test dari Browser/Terminal:

```bash
# Test health endpoint
curl http://202.10.42.37:5000/health

# Atau buka di browser
http://202.10.42.37:5000/health
```

**Expected response:**
```json
{"status":"ok","message":"OCR Backend is running"}
```

### Test OCR dengan Image:

```bash
curl -X POST -F "image=@receipt.jpg" http://202.10.42.37:5000/ocr
```

---

## 📱 Test di Mobile App

1. **Restart Expo Dev Server:**
   - Tekan `Ctrl+C` di terminal yang running `npm start`
   - Jalankan lagi: `npm start`
   - Tekan `a` untuk buka di Android emulator

2. **Test Fitur Scan Struk:**
   - Buka aplikasi
   - Tap tab **Input** atau tombol **+**
   - Tap **Scan Struk**
   - Pilih foto struk dari galeri
   - Backend akan otomatis process dengan Tesseract OCR!

3. **Cek Console Log:**
   - Di terminal Expo, akan muncul log:
   ```
   OCR Backend initialized: http://202.10.42.37:5000
   Using Tesseract OCR backend: http://202.10.42.37:5000
   ```

---

## ⚙️ User Bisa Override URL (Optional)

User masih bisa mengubah URL backend melalui Settings jika diperlukan:

1. Buka **Profil** → **Pengaturan Akun**
2. Isi **OCR Backend URL** dengan URL custom
3. Tap **Simpan Semua**

---

## 🔧 Monitoring Backend di VPS

### SSH ke VPS:
```bash
ssh root@202.10.42.37
```

### Perintah Berguna:

```bash
# Check status service
sudo systemctl status ocr-backend

# View logs real-time
sudo journalctl -u ocr-backend -f

# Restart service
sudo systemctl restart ocr-backend

# Check disk usage
df -h

# Check memory
free -h
```

---

## 📊 Next Steps (Optional)

### 1. Setup Domain (Recommended)

Daripada pakai IP, lebih baik pakai domain:

**Beli domain murah:**
- Niagahoster: `.my.id` Rp 15.000/tahun
- Rumahweb: `.my.id` Rp 20.000/tahun

**Point domain ke IP:**
```
A Record: api.keuanganpintar.my.id → 202.10.42.37
```

**Update app.json:**
```json
"ocrBackendUrl": "http://api.keuanganpintar.my.id:5000"
```

### 2. Setup HTTPS/SSL (Recommended untuk Production)

```bash
# Di VPS, install Nginx dan Certbot
sudo apt install nginx certbot python3-certbot-nginx -y

# Konfigurasi Nginx sebagai reverse proxy
sudo nano /etc/nginx/sites-available/ocr-backend
```

**Isi:**
```nginx
server {
    listen 80;
    server_name api.keuanganpintar.my.id;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/ocr-backend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Get SSL certificate (GRATIS dari Let's Encrypt)
sudo certbot --nginx -d api.keuanganpintar.my.id
```

**Update app.json:**
```json
"ocrBackendUrl": "https://api.keuanganpintar.my.id"
```

### 3. Setup Monitoring (Optional)

Install monitoring tools:
```bash
# Install htop untuk monitoring resource
sudo apt install htop -y

# Jalankan
htop
```

---

## 🎯 Summary

✅ **Backend OCR deployed** di VPS Rumahweb  
✅ **URL Production:** `http://202.10.42.37:5000`  
✅ **Auto-initialize** di mobile app  
✅ **Running 24/7** dengan systemd  
✅ **Firewall configured** (port 22, 5000)  
✅ **Tesseract OCR** installed dan siap pakai  

**Aplikasi mobile sekarang sudah terhubung ke backend production!** 🎉

---

## 📞 Troubleshooting

**Backend tidak bisa diakses dari mobile:**
1. Pastikan firewall VPS allow port 5000
2. Check service status: `sudo systemctl status ocr-backend`
3. Check logs: `sudo journalctl -u ocr-backend -n 50`

**OCR tidak akurat:**
1. Pastikan foto struk jelas dan tidak buram
2. Coba improve parsing logic di `app.py`
3. Install bahasa Tesseract tambahan jika perlu

**App masih pakai mock data:**
1. Restart Expo dev server
2. Clear app cache: tekan `shift+r` di Expo
3. Check console log untuk error

---

Selamat! Backend OCR Anda sudah production-ready! 🚀
