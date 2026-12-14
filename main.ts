import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const entry = [
  'FORMULA (swap [PRODUCT]/[POSE]/[COLOR], keep defaults): "Studio e-commerce photo of [PRODUCT, material, COLOR], [POSE], centered, 70% of frame, on [SURFACE=pale oak], seamless [BACKGROUND=warm ivory], [ANGLE=eye-level three-quarter], [LENS=85mm f/8, deep focus], [LIGHT=softbox upper-left, bounce right, faint rim], soft shadow, true color, exact label text, [STYLE=premium minimalist catalog], 1:1. No hands, props, extra logos/text, warp, blur, glare."',
  'EXAMPLE: "Studio e-commerce photo of matte sage-green ceramic mug, cream interior, handle right, centered, 70% of frame, pale oak, warm ivory, eye-level three-quarter, 85mm f/8 deep focus, softbox upper-left, bounce right, faint rim, soft shadow, true color, premium minimalist catalog, 1:1, no props or extra text."',
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
