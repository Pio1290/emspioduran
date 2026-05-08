#!/bin/bash

# ============================================
# TESDA EMS NC II Reviewer - APK Build Script
# ============================================
# This script builds the Next.js app as a static export,
# syncs it with Capacitor, and builds the Android APK.
#
# Prerequisites:
# - Node.js 18+ & bun/npm
# - Android SDK (with ANDROID_HOME set)
# - Java JDK 17+
#
# Usage:
#   chmod +x build-apk.sh
#   ./build-apk.sh              # Debug APK
#   ./build-apk.sh --release    # Release APK (requires signing key)
# ============================================

set -e

echo "🚑 TESDA EMS NC II Reviewer - APK Builder"
echo "=========================================="

# Check for required tools
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is required but not installed. Aborting."; exit 1; }
command -v java >/dev/null 2>&1 || { echo "❌ Java JDK is required but not installed. Aborting."; exit 1; }

# Check ANDROID_HOME
if [ -z "$ANDROID_HOME" ]; then
    echo "⚠️  ANDROID_HOME is not set."
    echo "   Please set it to your Android SDK path, e.g.:"
    echo "   export ANDROID_HOME=\$HOME/Android/Sdk"
    echo "   or: export ANDROID_HOME=\$HOME/Library/Android/sdk (macOS)"
    exit 1
fi

echo "✅ ANDROID_HOME: $ANDROID_HOME"

# Step 1: Install dependencies
echo ""
echo "📦 Step 1: Installing dependencies..."
bun install

# Step 2: Build Next.js static export
echo ""
echo "🏗️  Step 2: Building Next.js static export..."
# For Capacitor, we need a static export
# The next.config.ts should have output: "export" or we use the standalone output
NEXT_BUILD_MODE=export bun run build

# Step 3: Sync with Capacitor
echo ""
echo "🔄 Step 3: Syncing with Capacitor..."
npx cap sync android

# Step 4: Build APK
echo ""
echo "📱 Step 4: Building Android APK..."

BUILD_TYPE="debug"

if [ "$1" = "--release" ]; then
    BUILD_TYPE="release"
    echo "🔐 Building RELEASE APK..."
else
    echo "🔧 Building DEBUG apk..."
fi

cd android
./gradlew "assemble${BUILD_TYPE^}"  # assembleDebug or assembleRelease
cd ..

# Show output location
if [ "$BUILD_TYPE" = "debug" ]; then
    APK_PATH="android/app/build/outputs/apk/debug/app-debug.apk"
else
    APK_PATH="android/app/build/outputs/apk/release/app-release.apk"
fi

if [ -f "$APK_PATH" ]; then
    echo ""
    echo "✅ APK built successfully!"
    echo "📱 APK Location: $APK_PATH"
    echo ""
    echo "To install on a connected Android device:"
    echo "  adb install $APK_PATH"
    echo ""
    echo "To copy to your phone:"
    echo "  Transfer $APK_PATH to your Android device and install it"
else
    echo "❌ APK not found at expected location. Check build output above."
fi
