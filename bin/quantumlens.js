#!/usr/bin/env node

/**
 * Node.js CLI Wrapper for QuantumLens
 */

const { spawn } = require("child_process");

const args = process.argv.slice(2);
const pythonCmd = process.platform === "win32" ? "python" : "python3";

const child = spawn(pythonCmd, ["-m", "quantum_lens", ...args], {
  stdio: "inherit",
  shell: true,
});

child.on("error", (err) => {
  console.error("\x1b[31m[QuantumLens Error]\x1b[0m Failed to spawn Python environment:", err.message);
  console.error("Please ensure Python 3.9+ is installed and accessible in your system PATH.");
  process.exit(1);
});

child.on("exit", (code) => {
  process.exit(code || 0);
});
