#!/bin/bash

# Script untuk setup backend OCR di VPS Rumahweb
# Jalankan dengan: bash setup-vps.sh

echo "🚀 Starting VPS Setup for OCR Backend..."

# 1. Update system
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# 2. Install Python dan pip
echo "🐍 Installing Python and pip..."
sudo apt install python3 python3-pip python3-venv -y

# 3. Install Tesseract OCR
echo "📸 Installing Tesseract OCR..."
sudo apt install tesseract-ocr -y
sudo apt install tesseract-ocr-ind -y  # Bahasa Indonesia

# 4. Install dependencies untuk Pillow
echo "🖼️ Installing image processing dependencies..."
sudo apt install libjpeg-dev zlib1g-dev -y

# 5. Install Git
echo "📚 Installing Git..."
sudo apt install git -y

# 6. Verify installations
echo "✅ Verifying installations..."
python3 --version
pip3 --version
tesseract --version

echo "✨ System setup complete!"
echo ""
echo "Next steps:"
echo "1. Create directory: mkdir -p /var/www/ocr-backend"
echo "2. Upload your backend code"
echo "3. Run: bash setup-backend.sh"
