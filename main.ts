import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning pitch for the 1 kg high-protein pizza (385 characters).
const PITCH =
  "1 kg high-protein pizza, 138g protein total. Crust: 250g cottage cheese blended with 250g self-raising flour; press into a tray. Spread 150ml passata, add 200g mozzarella and 200g grilled chicken breast. Bake at 220°C for 18–20 min on the middle shelf. Rest 2 min, then cut: bubbling cheese, blistered crust, 35g protein per quarter. Shop-bought, first-timer-simple, genuinely filling.";

// The gate requires 1-600 characters of UTF-8 text, not only whitespace.
const charCount = [...PITCH].length;
if (charCount < 1 || charCount > 600 || PITCH.trim().length === 0) {
  throw new Error(`Pitch must be 1-600 characters, got ${charCount}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf8");
// Verify the written file round-trips byte for byte.
if (readFileSync(outPath, "utf8") !== PITCH) {
  throw new Error("entry.txt did not round-trip");
}
console.log(`Wrote ${outPath} (${charCount} characters)`);
