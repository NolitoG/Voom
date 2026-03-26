/**
 * Arranca `next dev`. Atajos (misma terminal, con foco en la terminal):
 *   i         → compila, instala y abre la app en el Simulador iOS (Run)
 *   x         → solo abre el proyecto en Xcode
 *   Ctrl+C    → termina Next
 */
const { spawn, execFileSync } = require("child_process");
const readline = require("readline");
const path = require("path");

const frontendRoot = path.join(__dirname, "..");
const xcodeProj = path.resolve(frontendRoot, "../ios/VoomParking/VoomParking.xcodeproj");
const runSimScript = path.join(__dirname, "run-ios-simulator.sh");

const next = spawn("npx", ["next", "dev", "-H", "0.0.0.0"], {
  cwd: frontendRoot,
  stdio: ["ignore", "inherit", "inherit"],
  shell: true,
});

console.log(
  "\n  [VOOM] Pulsa \x1b[1mi\x1b[0m → compilar y lanzar en el \x1b[1mSimulador\x1b[0m (Run)." +
    "\n         Pulsa \x1b[1mx\x1b[0m → abrir solo Xcode." +
    "\n         Ctrl+C → salir." +
    "\n  \x1b[1mVoomWebURL\x1b[0m en Info.plist: http://127.0.0.1:PUERTO/onboarding (mismo puerto que Next)." +
    "\n  Simulador: export VOOM_SIM_DEVICE='iPhone 16 Pro' (opcional).\n",
);

function runSimulatorBuild() {
  if (process.platform !== "darwin") {
    console.log("\n[VOOM] Simulador iOS solo en macOS.");
    return;
  }
  console.log("\n[VOOM] Lanzando build en simulador…\n");
  const child = spawn("bash", [runSimScript], {
    stdio: "inherit",
    cwd: frontendRoot,
    env: { ...process.env },
  });
  child.on("error", (e) => console.error("[VOOM]", e.message));
}

if (process.stdin.isTTY) {
  readline.emitKeypressEvents(process.stdin);
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding("utf8");

  process.stdin.on("keypress", (_str, key) => {
    if (!key) return;
    if (key.ctrl && key.name === "c") {
      next.kill("SIGTERM");
      process.exit(0);
    }
    if (key.name === "i") {
      runSimulatorBuild();
    }
    if (key.name === "x") {
      if (process.platform === "darwin") {
        try {
          execFileSync("open", [xcodeProj], { stdio: "inherit" });
        } catch (e) {
          console.error("\n[VOOM] No se pudo abrir Xcode:", e.message);
        }
      }
    }
  });
} else {
  console.log("  (stdin no es TTY: npm run ios:sim o npm run open:xcode)\n");
}

next.on("exit", (code) => {
  if (process.stdin.isTTY) {
    try {
      process.stdin.setRawMode(false);
    } catch {
      /* ignore */
    }
  }
  process.exit(code ?? 0);
});
