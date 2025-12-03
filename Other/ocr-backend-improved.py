from flask import Flask, request, jsonify
from flask_cors import CORS
import pytesseract
from PIL import Image
import io
import re
import base64

app = Flask(__name__)
CORS(app)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok", "message": "OCR Backend is running"})

@app.route('/ocr', methods=['POST'])
def ocr():
    try:
        # Check Content-Type to determine request format
        content_type = request.headers.get('Content-Type', '')
        
        if 'application/json' in content_type:
            # Handle JSON with base64 image (from mobile app)
            data = request.get_json()
            if not data or 'image' not in data:
                return jsonify({"error": "No image provided in JSON"}), 400
            
            # Decode base64 image
            import base64
            base64_image = data['image']
            # Remove data URL prefix if present (e.g., "data:image/jpeg;base64,")
            if ',' in base64_image:
                base64_image = base64_image.split(',')[1]
            
            image_data = base64.b64decode(base64_image)
            image = Image.open(io.BytesIO(image_data))
            
        else:
            # Handle multipart/form-data (file upload - for backward compatibility)
            if 'image' not in request.files:
                return jsonify({"error": "No image file provided"}), 400
            
            file = request.files['image']
            image = Image.open(io.BytesIO(file.read()))
        
        # OCR processing (same for both formats)
        text = pytesseract.image_to_string(image, lang='ind+eng')
        
        # Parse text untuk extract data transaksi
        result = parse_receipt(text)
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

def parse_receipt(text):
    """
    Parse receipt text to extract:
    - Total amount
    - Store name or item summary
    - List of items for notes
    """
    lines = [line.strip() for line in text.strip().split('\n') if line.strip()]
    
    # Extract total amount (prioritas: Total, Sub Total, Bayar)
    total_amount = 0
    total_keywords = ['total', 'grand total', 'sub total', 'bayar', 'payment']
    
    for line in lines:
        line_lower = line.lower()
        # Check if line contains total keyword
        if any(keyword in line_lower for keyword in total_keywords):
            # Extract number from line
            # Pattern: mencari angka dengan format Rp 70.000 atau 70.000 atau 70000
            matches = re.findall(r'(?:Rp\.?\s*)?(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{2})?)', line)
            if matches:
                # Ambil angka terbesar dari line (biasanya yang paling akhir)
                for match in matches:
                    try:
                        # Clean number: remove dots and commas
                        clean_number = match.replace('.', '').replace(',', '')
                        amount = float(clean_number)
                        # Update jika lebih besar (untuk handle "Total Rp 70.000")
                        if amount > total_amount:
                            total_amount = amount
                    except:
                        pass
    
    # Jika tidak ada total, cari angka terbesar di seluruh text
    if total_amount == 0:
        all_numbers = re.findall(r'(?:Rp\.?\s*)?(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{2})?)', text)
        for num in all_numbers:
            try:
                clean_number = num.replace('.', '').replace(',', '')
                amount = float(clean_number)
                if amount > total_amount and amount < 10000000:  # Max 10 juta (sanity check)
                    total_amount = amount
            except:
                pass
    
    # Extract items (lines yang mengandung "x" dan angka, atau numbered items)
    items = []
    for i, line in enumerate(lines):
        # Pattern untuk detect item: "1. Item Name" atau "Item x Price"
        if re.search(r'\d+\s*x\s*\d+', line.lower()) or re.match(r'^\d+\.?\s+\w+', line):
            # Skip lines yang mengandung total keywords
            if not any(keyword in line.lower() for keyword in total_keywords + ['qty', 'kembali']):
                # Extract item name (ambil text sebelum "x" atau setelah number)
                item_match = re.match(r'^\d+\.?\s+(.+?)(?:\s+\d+\s*x|\s+Rp)', line)
                if item_match:
                    item_name = item_match.group(1).strip()
                    if len(item_name) > 3:  # Minimal 3 karakter
                        items.append(item_name)
                elif 'x' in line.lower():
                    # Extract text sebelum "x"
                    parts = line.split('x')[0]
                    # Remove leading numbers dan dots
                    item_name = re.sub(r'^\d+\.?\s*', '', parts).strip()
                    if len(item_name) > 3:
                        items.append(item_name)
    
    # Determine store name or transaction name
    # Biasanya di baris pertama atau kedua
    store_name = "Belanja"
    for line in lines[:5]:  # Check first 5 lines
        # Skip lines dengan angka banyak atau total
        if not re.search(r'\d{3,}', line) and len(line) > 3:
            # Bisa jadi nama toko
            if not any(keyword in line.lower() for keyword in ['total', 'qty', 'bayar', 'kembali', 'cash']):
                store_name = line[:30]  # Max 30 chars
                break
    
    # Jika ada items, gunakan sebagai store name
    if items:
        if len(items) == 1:
            store_name = items[0]
        else:
            store_name = f"Belanja ({len(items)} items)"
    
    # Create note with item details
    note = ""
    if items:
        note = "Items: " + ", ".join(items[:5])  # Max 5 items in note
        if len(items) > 5:
            note += f" +{len(items)-5} lainnya"
    else:
        # Fallback: gunakan beberapa baris pertama sebagai note
        note = " | ".join(lines[:3])[:100]
    
    return {
        "item": store_name,
        "amount": total_amount,
        "type": "Pengeluaran",
        "note": note
    }

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
