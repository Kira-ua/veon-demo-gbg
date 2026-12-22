// One-off: crops and converts the client's own object images (downloaded from the client's site)
// into WebP sizes in public/images. Usage: node scripts/prepare-images.mjs <raw-dir>
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const raw = process.argv[2];
if (!raw) throw new Error("raw dir required");
const out = path.resolve("public/images");
fs.mkdirSync(out, { recursive: true });

// name: [source, crop {left, top, width, height}, widths]
const jobs = {
  "bmw-kulparkivska": ["administrativna-budivlya-z-avtosalonom-bmw__01.jpg", { left: 0, top: 40, width: 1000, height: 562 }, [640, 1000]],
  "uku-gurtozhytok": ["studentskij-gurtozhitok__01.jpg", { left: 80, top: 0, width: 843, height: 562 }, [480, 843]],
  "uku-irc": ["informacijno-resursnij-centr-im-mitropolita-andreia-sheptickogo__01.jpg", { left: 60, top: 0, width: 792, height: 528 }, [480, 792]],
  "tc-vam": ["torgovij-centr-vam__22.jpg", { left: 200, top: 0, width: 681, height: 454 }, [480, 681]],
  "protek-sklad-1": ["sklad-1-sto-ta__16.jpg", { left: 0, top: 30, width: 670, height: 447 }, [480, 670]],
  "zhk-novyi": ["nastupna-cherga-zhk-novij__00.jpg", { left: 160, top: 0, width: 825, height: 550 }, [480, 825]],
  "zhk-mone": ["mone__01.jpg", { left: 152, top: 0, width: 510, height: 340 }, [480, 510]],
  "park-inn": ["zhitlovij-budinok-5__00.jpg", { left: 0, top: 80, width: 3490, height: 2327 }, [640, 960, 1440]],
};

for (const [name, [src, crop, widths]] of Object.entries(jobs)) {
  for (const w of widths) {
    const file = path.join(out, `${name}-${w}.webp`);
    const info = await sharp(path.join(raw, src)).extract(crop).resize({ width: w }).webp({ quality: 72 }).toFile(file);
    console.log(`${name}-${w}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`);
  }
}

// Emblem: keep the drawing, drop editor metadata and excess precision (P-R002: the original SVG is ~75 KB).
const svg = fs.readFileSync(path.join(raw, "gbg-logo.svg"), "utf8")
  .replace(/<\?xml[^>]*>\s*/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<title>[\s\S]*?<\/title>|<desc>[\s\S]*?<\/desc>|<defs><\/defs>/g, "")
  .replace(/(\d+\.\d{2})\d+/g, "$1")
  .replace(/\s{2,}/g, " ")
  .replace(/>\s+</g, "><");
fs.writeFileSync(path.join(out, "gbg-emblem.svg"), svg);
console.log("gbg-emblem.svg", (svg.length / 1024).toFixed(0) + "KB");
