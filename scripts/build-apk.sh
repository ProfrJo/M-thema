#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${MATHEMA_SDK:?Define MATHEMA_SDK with your Android SDK path}"
MATHEMA_TOOLS="${MATHEMA_BUILD_TOOLS:-$MATHEMA_SDK/build-tools/35.0.0}"
MATHEMA_JAR="$MATHEMA_SDK/platforms/android-35/android.jar"
npm run build
mkdir -p build/classes build/generated build/dex
"$MATHEMA_TOOLS/aapt2" compile --dir android/app/src/main/res -o build/resources.zip
"$MATHEMA_TOOLS/aapt2" link -o build/unsigned.apk -I "$MATHEMA_JAR" --manifest android/app/src/main/AndroidManifest.xml --java build/generated -A dist build/resources.zip
find android/app/src/main/java build/generated -name '*.java' > build/java-sources.txt
if command -v javac >/dev/null 2>&1; then
 javac -source 17 -target 17 -classpath "$MATHEMA_JAR" -d build/classes @build/java-sources.txt
elif [ -n "${MATHEMA_ECJ:-}" ]; then
 java -jar "$MATHEMA_ECJ" -8 -classpath "$MATHEMA_JAR" -d build/classes @build/java-sources.txt
else
 echo 'Se necesita JDK 17+ (javac) o MATHEMA_ECJ con la ruta de Eclipse ECJ.' >&2
 exit 1
fi
(cd build/classes && zip -q -r ../classes.jar .)
"$MATHEMA_TOOLS/d8" --lib "$MATHEMA_JAR" --min-api 26 --output build/dex build/classes.jar
(cd build/dex && zip -q -j ../unsigned.apk classes.dex)
"$MATHEMA_TOOLS/zipalign" -f -p 4 build/unsigned.apk build/aligned.apk
if [ ! -f preview.keystore ]; then
 keytool -genkeypair -keystore preview.keystore -storepass android -keypass android -alias androiddebugkey -dname 'CN=Mathema Preview,O=CAVII Studio,C=MX' -keyalg RSA -keysize 2048 -validity 10000
fi
"$MATHEMA_TOOLS/apksigner" sign --ks preview.keystore --ks-key-alias androiddebugkey --ks-pass pass:android --key-pass pass:android --out build/Mathema-0.3.0-preview.apk build/aligned.apk
"$MATHEMA_TOOLS/apksigner" verify --verbose build/Mathema-0.3.0-preview.apk
echo 'APK listo: build/Mathema-0.3.0-preview.apk'
