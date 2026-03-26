#!/usr/bin/env bash
# Compila VoomParking e instala y lanza la app en el simulador (equivalente a Run en Xcode).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
PROJ="$REPO_ROOT/ios/VoomParking/VoomParking.xcodeproj"
DERIVED="$REPO_ROOT/frontend/.ios-derived"
BUNDLE_ID="com.voom.parking.demo"
DEVICE="${VOOM_SIM_DEVICE:-iPhone 16 Pro}"

if [[ ! -d "$PROJ" ]]; then
  echo "[VOOM] No existe el proyecto: $PROJ"
  exit 1
fi

mkdir -p "$DERIVED"

UDID=""
if command -v python3 &>/dev/null; then
  export VOOM_SIM_DEVICE="$DEVICE"
  UDID="$(xcrun simctl list devices available -j 2>/dev/null | python3 -c "
import json, sys, os
name = os.environ.get('VOOM_SIM_DEVICE', 'iPhone 16 Pro')
data = json.load(sys.stdin)
for _rt, devices in data.get('devices', {}).items():
    if 'iOS' not in _rt:
        continue
    for dev in devices:
        if dev.get('name') == name and dev.get('isAvailable', True):
            print(dev['udid'])
            raise SystemExit(0)
raise SystemExit(1)
" || true)"
fi

if [[ -z "$UDID" ]]; then
  echo "[VOOM] No encontré un simulador disponible llamado: $DEVICE"
  echo "       Prueba: export VOOM_SIM_DEVICE='iPhone 16'"
  echo "       Lista: xcrun simctl list devices available"
  exit 1
fi

# Un solo simulador: apagar todos, cerrar la app Simulator (si no, a veces quedan 2 ventanas)
# y volver a abrir solo el dispositivo elegido.
if [[ "${VOOM_SIM_KEEP_OTHERS:-}" != "1" ]]; then
  echo "[VOOM] Apagando simuladores y cerrando la app Simulator (solo quedará $DEVICE)."
  echo "       Para no hacerlo: export VOOM_SIM_KEEP_OTHERS=1"
  xcrun simctl shutdown all 2>/dev/null || true
  sleep 0.6
  killall Simulator 2>/dev/null || true
  sleep 0.4
fi

if ! xcrun simctl boot "$UDID" 2>/dev/null; then
  if ! xcrun simctl list devices booted 2>/dev/null | grep -q "$UDID"; then
    echo "[VOOM] No pude arrancar el simulador ($DEVICE)."
    exit 1
  fi
fi

# Abrir Simulator ya enfocado en este UDID (evita ventanas “fantasma” de otro modelo).
open -a Simulator --args -CurrentDeviceUDID "$UDID" 2>/dev/null || open -a Simulator 2>/dev/null || true

echo "[VOOM] Compilando → $DEVICE ($UDID)…"

set +e
xcodebuild \
  -project "$PROJ" \
  -scheme VoomParking \
  -destination "platform=iOS Simulator,id=$UDID" \
  -configuration Debug \
  -derivedDataPath "$DERIVED" \
  build
XC=$?
set -e
if [[ $XC -ne 0 ]]; then
  echo "[VOOM] xcodebuild falló (código $XC). Abre el .xcodeproj en Xcode y revisa Signing."
  exit "$XC"
fi

APP="$DERIVED/Build/Products/Debug-iphonesimulator/VoomParking.app"
if [[ ! -d "$APP" ]]; then
  echo "[VOOM] No encontré el .app en $APP"
  exit 1
fi

xcrun simctl install "$UDID" "$APP"
xcrun simctl launch "$UDID" "$BUNDLE_ID"
echo "[VOOM] App lanzada en el simulador."
