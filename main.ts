import { writeFileSync, mkdirSync } from "node:fs";
// Scene-Locked: The Milo Animation Formula — a compact, repeatable formula that locks character, sound and quality scene by scene. Gate 1-1000 chars (competition.yaml).
const entry = "LOCK-BLOCK (paste verbatim in every scene): Milo, small orange tabby, green eyes, 5 tail rings, left-ear notch, red scarf #C0392B, fur #E67E22, bible MILO-07, seed 9021. Flux.1 Pro keyframes, Runway Gen-4 Turbo 24fps 5s, camera locked. WORKFLOW: 1) 3-view turnaround. 2) One LOCK-BLOCK + one action line per scene. 3) DaVinci LUT Rain-Gold, grain 12. SOUND: ElevenLabs v3 narrator, rain -20dB, hum 196Hz, Suno 68BPM D-major, same mix. SCENES: 1) Rainy street, lantern dark. 2) Puddle mirror, Milo hesitates. 3) Shop window, flicker. 4) Lantern lights gold. 5) Milo carries the glow home. CHECK: 5-point drift check per shot; fail 3+, re-render twice max from keyframe.";
if (entry.length < 1 || entry.length > 1000) throw new Error(`entry is ${entry.length} chars, must be 1-1000`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
