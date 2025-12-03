#!/bin/bash
# Quick Build Script - Manual APK Build (No EAS)

echo "🔨 Building Android APK Locally (No EAS Required)"
echo "=================================================="
echo ""

# Check if Android Studio is installed
if [ ! -d "$HOME/Library/Android/sdk" ]; then
    echo "❌ Android SDK not found!"
    echo ""
    echo "Please install Android Studio first:"
    echo "https://developer.android.com/studio"
    exit 1
fi

echo "✅ Android SDK found"
echo ""

# Set Android environment
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Step 1: Prebuild (if android folder doesn't exist)
if [ ! -d "android" ]; then
    echo "📦 Step 1: Running expo prebuild..."
    npx expo prebuild --platform android
    
    if [ $? -ne 0 ]; then
        echo "❌ Prebuild failed!"
        exit 1
    fi
    echo "✅ Prebuild completed"
    echo ""
else
    echo "✅ Android folder already exists, skipping prebuild"
    echo ""
fi

# Step 2: Build APK
echo "🔨 Step 2: Building APK..."
cd android

# Clean build
./gradlew clean

# Build release APK
./gradlew assembleRelease

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo ""
echo "=================================================="
echo "✅ BUILD SUCCESS!"
echo "=================================================="
echo ""
echo "📱 APK Location:"
echo "   app/build/outputs/apk/release/app-release.apk"
echo ""

# Copy to Desktop for easy access
APK_PATH="app/build/outputs/apk/release/app-release.apk"
if [ -f "$APK_PATH" ]; then
    cp "$APK_PATH" ~/Desktop/MobileKeuanganPintar.apk
    echo "✅ APK copied to Desktop: MobileKeuanganPintar.apk"
    echo ""
fi

echo "📋 Next Steps:"
echo "1. Install APK: adb install $APK_PATH"
echo "2. Or copy APK to phone and install manually"
echo ""
echo "💡 APK size:"
ls -lh "$APK_PATH" | awk '{print "   " $5}'
