# 🚀 Update Backend OCR - Improved Parsing

Backend OCR sudah diupdate dengan parsing logic yang lebih baik untuk handle struk dengan multiple items.

## ✨ Fitur Baru:

### 1. **Smart Total Detection**
- Prioritas extract dari: "Total", "Grand Total", "Sub Total", "Bayar"
- Fallback: cari angka terbesar jika tidak ada keyword
- Sanity check: max 10 juta (avoid false positive)

### 2. **Multiple Items Detection**
- Detect items dengan pattern: `1. Item Name` atau `Item x Price`
- Extract nama item dari setiap baris
- Skip baris yang mengandung total/qty/kembali

### 3. **Smart Transaction Naming**
- **1 item:** Gunakan nama item sebagai transaction name
- **Multiple items:** "Belanja (3 items)"
- **Fallback:** Coba extract nama toko dari baris pertama

### 4. **Detailed Notes**
- List semua items di catatan: "Items: Telur 1 lusin, Fruit Tea Apple, Sosis Bakar"
- Max 5 items di note, sisanya "+X lainnya"

---

## 📝 Contoh Output:

### Input (OCR Text):
```
1 lusin x 36,000 Rp 36.000
2. Fruit Tea Apple
1 500 ml x 7,000 Rp 7.000
3. Belfood Sosis Bakar
1 x 27,000 Rp 27.000
Total QTY : 14
Sub Total Rp 70.000
Total Rp 70.000
```

### Output (Parsed):
```json
{
  "item": "Belanja (3 items)",
  "amount": 70000,
  "type": "Pengeluaran",
  "note": "Items: lusin, Fruit Tea Apple, Belfood Sosis Bakar"
}
```

---

## 🔄 Cara Update Backend di VPS:

### Opsi 1: Upload File Baru via SCP

Dari Mac Anda:
```bash
# Upload improved backend
scp /Users/fibr-mac/Downloads/KULIAH/new/Mobile-Keuangan-Pintar/ocr-backend-improved.py root@202.10.42.37:/var/www/ocr-backend/app.py

# SSH ke VPS
ssh root@202.10.42.37

# Restart service
sudo systemctl restart ocr-backend

# Check status
sudo systemctl status ocr-backend
```

### Opsi 2: Edit Langsung di VPS

SSH ke VPS:
```bash
ssh root@202.10.42.37

# Edit app.py
nano /var/www/ocr-backend/app.py
```

Copy paste code dari `ocr-backend-improved.py`, lalu:
```bash
# Save: Ctrl+X, Y, Enter

# Restart service
sudo systemctl restart ocr-backend

# Check logs
sudo journalctl -u ocr-backend -f
```

---

## 🧪 Test Backend Baru:

```bash
# Test dengan curl
curl -X POST -F "image=@receipt.jpg" http://202.10.42.37/ocr
```

Expected response:
```json
{
  "item": "Belanja (3 items)",
  "amount": 70000.0,
  "type": "Pengeluaran",
  "note": "Items: lusin, Fruit Tea Apple, Belfood Sosis Bakar"
}
```

---

## 📱 Test di Mobile App:

1. Reload app (tekan `r` di Expo terminal)
2. Scan struk yang sama
3. Seharusnya muncul:
   - **Nama:** "Belanja (3 items)"
   - **Jumlah:** Rp 70.000
   - **Catatan:** "Items: Telur 1 lusin, Fruit Tea Apple, Sosis Bakar"

---

## 🎯 Improvements:

### Parsing Logic:
- ✅ Better total detection (multiple keywords)
- ✅ Item extraction dengan regex pattern
- ✅ Smart store name detection
- ✅ Detailed notes dengan item list

### Error Handling:
- ✅ Sanity check untuk amount (max 10 juta)
- ✅ Fallback jika tidak detect items
- ✅ Clean number formatting (remove dots/commas)

---

## 🔍 Troubleshooting:

**Jika total tidak akurat:**
- Backend akan cari keyword: total, sub total, bayar
- Jika tidak ada, ambil angka terbesar
- Check logs: `sudo journalctl -u ocr-backend -f`

**Jika items tidak terdetect:**
- Pattern yang dicari: `1. Item` atau `Item x Price`
- Bisa improve regex pattern sesuai format struk Anda

**Jika service tidak restart:**
```bash
sudo systemctl stop ocr-backend
sudo systemctl start ocr-backend
sudo systemctl status ocr-backend
```

---

Silakan update backend di VPS dan test! 🚀
