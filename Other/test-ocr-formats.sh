#!/bin/bash
# Script untuk test OCR backend dengan kedua format (JSON dan file upload)

echo "🧪 Testing OCR Backend - Dual Format Support"
echo "=============================================="
echo ""

BACKEND_URL="http://202.10.42.37"

# Test 1: Health Check
echo "1️⃣ Testing Health Endpoint..."
HEALTH_RESPONSE=$(curl -s "${BACKEND_URL}/health")
if [ $? -eq 0 ]; then
    echo "✅ Backend is accessible"
    echo "   Response: $HEALTH_RESPONSE"
else
    echo "❌ Backend is NOT accessible"
    exit 1
fi

echo ""
echo "=============================================="
echo ""

# Test 2: OCR with File Upload (backward compatibility)
echo "2️⃣ Testing OCR with File Upload (multipart/form-data)..."
echo "   Note: Requires a test image file"

if [ -f "test-receipt.jpg" ] || [ -f "test-receipt.png" ]; then
    TEST_IMAGE=$(ls test-receipt.* 2>/dev/null | head -1)
    echo "   Using test image: $TEST_IMAGE"
    
    UPLOAD_RESPONSE=$(curl -s -X POST "${BACKEND_URL}/ocr" \
        -F "image=@$TEST_IMAGE")
    
    if echo "$UPLOAD_RESPONSE" | grep -q "error"; then
        echo "❌ File upload test failed"
        echo "   Response: $UPLOAD_RESPONSE"
    else
        echo "✅ File upload test passed"
        echo "   Response: $UPLOAD_RESPONSE"
    fi
else
    echo "⚠️  No test image found (test-receipt.jpg/png)"
    echo "   Skipping file upload test"
fi

echo ""
echo "=============================================="
echo ""

# Test 3: OCR with JSON (mobile app format)
echo "3️⃣ Testing OCR with JSON (base64 format)..."
echo "   Note: This is the format used by mobile app"

# Create a small test base64 image (1x1 white pixel PNG)
TEST_BASE64="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="

JSON_RESPONSE=$(curl -s -X POST "${BACKEND_URL}/ocr" \
    -H "Content-Type: application/json" \
    -d "{\"image\": \"$TEST_BASE64\"}")

if echo "$JSON_RESPONSE" | grep -q "error"; then
    echo "⚠️  JSON test returned error (expected for minimal test image)"
    echo "   Response: $JSON_RESPONSE"
else
    echo "✅ JSON format accepted by backend"
    echo "   Response: $JSON_RESPONSE"
fi

echo ""
echo "=============================================="
echo ""

# Summary
echo "📋 Test Summary:"
echo ""
echo "Format Support:"
echo "  - Health Check: ✅"
echo "  - File Upload (multipart/form-data): Check above"
echo "  - JSON (base64): Check above"
echo ""
echo "💡 Next Steps:"
echo "1. If all tests pass, backend is ready for mobile app"
echo "2. Test with actual receipt image from mobile app"
echo "3. No APK rebuild needed - just test existing APK"
echo ""
