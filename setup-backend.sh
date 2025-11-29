#!/bin/bash

# Script untuk setup backend Flask OCR
# Jalankan setelah upload code ke /var/www/ocr-backend

echo "🚀 Setting up Flask OCR Backend..."

# Navigate to backend directory
cd /var/www/ocr-backend || exit

# Create virtual environment
echo "🔧 Creating virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "✅ Activating virtual environment..."
source venv/bin/activate

# Install Python dependencies
echo "📦 Installing Python packages..."
pip install --upgrade pip
pip install flask flask-cors pillow pytesseract

# Create systemd service
echo "⚙️ Creating systemd service..."
sudo tee /etc/systemd/system/ocr-backend.service > /dev/null <<EOF
[Unit]
Description=OCR Backend Flask App
After=network.target

[Service]
User=root
WorkingDirectory=/var/www/ocr-backend
Environment="PATH=/var/www/ocr-backend/venv/bin"
ExecStart=/var/www/ocr-backend/venv/bin/python app.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Reload systemd
echo "🔄 Reloading systemd..."
sudo systemctl daemon-reload

# Enable and start service
echo "🚀 Starting OCR backend service..."
sudo systemctl enable ocr-backend
sudo systemctl start ocr-backend

# Setup firewall
echo "🔥 Configuring firewall..."
sudo ufw allow 22/tcp
sudo ufw allow 5000/tcp
sudo ufw --force enable

# Check service status
echo "📊 Service status:"
sudo systemctl status ocr-backend --no-pager

echo ""
echo "✨ Backend setup complete!"
echo ""
echo "🔍 Useful commands:"
echo "  - Check status: sudo systemctl status ocr-backend"
echo "  - View logs: sudo journalctl -u ocr-backend -f"
echo "  - Restart: sudo systemctl restart ocr-backend"
echo "  - Stop: sudo systemctl stop ocr-backend"
echo ""
echo "🌐 Test your backend:"
echo "  curl http://YOUR_SERVER_IP:5000/health"
