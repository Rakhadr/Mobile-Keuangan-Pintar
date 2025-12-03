#!/bin/bash
# Script untuk test koneksi backend OCR

echo "🔍 Testing Backend OCR Connection..."
echo "=================================="
echo ""

BACKEND_URL="http://202.10.42.37:5000"

# Test 1: Health Check
echo "1️⃣ Testing Health Endpoint..."
if curl -s --connect-timeout 5 "${BACKEND_URL}/health" > /dev/null 2>&1; then
    echo "✅ Backend is accessible!"
    curl -s "${BACKEND_URL}/health" | python3 -m json.tool
else
    echo "❌ Backend is NOT accessible"
    echo "   Possible issues:"
    echo "   - Backend server not running"
    echo "   - Firewall blocking port 5000"
    echo "   - Wrong IP address"
fi

echo ""
echo "=================================="
echo ""

# Test 2: Ping Server
echo "2️⃣ Testing Server Connectivity..."
if ping -c 3 202.10.42.37 > /dev/null 2>&1; then
    echo "✅ Server is reachable"
else
    echo "❌ Server is NOT reachable"
fi

echo ""
echo "=================================="
echo ""

# Instructions
echo "📋 Next Steps:"
echo ""
echo "If backend is NOT accessible:"
echo "1. SSH ke server: ssh user@202.10.42.37"
echo "2. Jalankan backend: python3 ocr-backend-improved.py"
echo "3. Buka port firewall: sudo ufw allow 5000/tcp"
echo ""
echo "If backend IS accessible:"
echo "1. Rebuild APK: eas build --platform android --profile preview"
echo ""
