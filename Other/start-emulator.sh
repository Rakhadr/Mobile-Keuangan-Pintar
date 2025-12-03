#!/bin/bash
# Script untuk menjalankan Android Emulator Pixel 4

echo "🔍 Mencari Android Emulator..."

# Set Android SDK path
ANDROID_HOME="$HOME/Library/Android/sdk"
EMULATOR="$ANDROID_HOME/emulator/emulator"

# Check if emulator exists
if [ ! -f "$EMULATOR" ]; then
    echo "❌ Android Emulator tidak ditemukan di: $EMULATOR"
    echo ""
    echo "Pastikan Android Studio sudah terinstall."
    echo "Path default: ~/Library/Android/sdk/emulator/emulator"
    exit 1
fi

echo "✅ Emulator ditemukan!"
echo ""

# List available AVDs
echo "📱 Daftar AVD yang tersedia:"
echo "================================"
"$EMULATOR" -list-avds
echo "================================"
echo ""

# Check if Pixel_4 exists
if "$EMULATOR" -list-avds | grep -q "Pixel_4"; then
    echo "🚀 Menjalankan Pixel_4 emulator..."
    "$EMULATOR" -avd Pixel_4 &
    echo "✅ Emulator Pixel_4 sedang starting..."
elif "$EMULATOR" -list-avds | grep -q "Pixel_4_API"; then
    # Find first Pixel 4 variant
    AVD_NAME=$("$EMULATOR" -list-avds | grep "Pixel_4_API" | head -1)
    echo "🚀 Menjalankan $AVD_NAME emulator..."
    "$EMULATOR" -avd "$AVD_NAME" &
    echo "✅ Emulator $AVD_NAME sedang starting..."
else
    echo "⚠️  Pixel_4 AVD tidak ditemukan."
    echo ""
    echo "Pilih AVD yang ingin dijalankan dari list di atas:"
    read -p "Nama AVD: " AVD_NAME
    
    if [ -n "$AVD_NAME" ]; then
        echo "🚀 Menjalankan $AVD_NAME emulator..."
        "$EMULATOR" -avd "$AVD_NAME" &
        echo "✅ Emulator $AVD_NAME sedang starting..."
    else
        echo "❌ Tidak ada AVD yang dipilih."
        exit 1
    fi
fi

echo ""
echo "💡 Tips:"
echo "   - Tunggu beberapa saat hingga emulator fully loaded"
echo "   - Untuk stop: adb emu kill"
echo "   - Untuk list devices: adb devices"
