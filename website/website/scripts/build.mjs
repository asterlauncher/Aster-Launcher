import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(resolve(dist, "server"), { recursive: true });
await mkdir(resolve(dist, "public"), { recursive: true });
await mkdir(resolve(dist, "public", "downloads"), { recursive: true });
await mkdir(resolve(dist, ".openai"), { recursive: true });

await cp(resolve(root, "worker", "index.js"), resolve(dist, "server", "index.js"));
await cp(resolve(root, "assets", "aster-icon.png"), resolve(dist, "public", "aster-icon.png"));
await cp(resolve(root, "assets", "aster-logo.png"), resolve(dist, "public", "aster-logo.png"));
await cp(resolve(root, "assets", "aster-core-loop.mp4"), resolve(dist, "public", "aster-core-loop.mp4"));
await cp(resolve(root, "assets", "launcher-preview.png"), resolve(dist, "public", "launcher-preview.png"));
await cp(
  resolve(root, "assets", "Aster_0.1.77_x64-setup.exe"),
  resolve(dist, "public", "downloads", "Aster_0.1.77_x64-setup.exe"),
);
await cp(
  resolve(root, "assets", "Aster-Launcher-0.9.0-Windows-x64-Setup.exe"),
  resolve(dist, "public", "downloads", "Aster-Launcher-0.9.0-Windows-x64-Setup.exe"),
);
await cp(
  resolve(root, ".openai", "hosting.json"),
  resolve(dist, ".openai", "hosting.json"),
);

console.log("Aster Launcher website built successfully.");
