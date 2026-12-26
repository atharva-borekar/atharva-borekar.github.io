#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Set ANDROID_HOME first}"
: "${KEYSTORE:?Set KEYSTORE to a private keystore outside this project}"
: "${KS_PASS:?Set KS_PASS to its password}"
sdk="$ANDROID_HOME/platforms/android-35/android.jar"
bin="$ANDROID_HOME/build-tools/${BUILD_TOOLS:-35.0.0}"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/classes" "$tmp/dex" "$tmp/assets"
cp *.js *.css index.html icon.svg manifest.webmanifest "$tmp/assets/"
javac -source 8 -target 8 -bootclasspath "$sdk" -d "$tmp/classes" android/Main.java
"$bin/d8" --lib "$sdk" --min-api 26 --output "$tmp/dex" "$tmp"/classes/dev/tickbook/quant/*.class
"$bin/aapt" package -f -M android/AndroidManifest.xml -I "$sdk" -A "$tmp/assets" -S android/res -F "$tmp/base.apk"
(cd "$tmp/dex" && zip -q "$tmp/base.apk" classes.dex)
"$bin/zipalign" -f 4 "$tmp/base.apk" "$tmp/aligned.apk"
"$bin/apksigner" sign --ks "$KEYSTORE" --ks-pass env:KS_PASS --out Tickbook.apk "$tmp/aligned.apk"
"$bin/apksigner" verify --verbose Tickbook.apk
