import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

await mkdir("public/images", { recursive: true });
const mark = await readFile("public/icon.svg");
await sharp(mark).resize(180, 180).png().toFile("public/apple-icon.png");
await sharp(mark).resize(32, 32).png().toFile("public/favicon-32.png");
await sharp("public/images/projects/splitsafe-live.jpg")
  .webp({ quality: 85 })
  .toFile("public/images/projects/splitsafe-live.webp");

const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#34465e"/></pattern></defs>
<rect width="1200" height="630" fill="#0a0d13"/><rect x="720" width="480" height="630" fill="url(#grid)"/>
<path d="M70 66h40v5H70z" fill="#e5565a"/><path d="M116 66h40v5h-40z" fill="#4a90e2"/><path d="M162 66h40v5h-40z" fill="#f28b3c"/>
<text x="70" y="144" fill="#94a8c3" font-family="sans-serif" font-size="16" letter-spacing="4">SOFTWARE · DATA · AI</text>
<text x="65" y="263" fill="#f3f6fa" font-family="sans-serif" font-size="90" font-weight="600" letter-spacing="-4">Thant</text><text x="65" y="363" fill="#f3f6fa" font-family="sans-serif" font-size="90" font-weight="600" letter-spacing="-4">Sin Nyan<tspan fill="#8abbfa">.</tspan></text>
<text x="70" y="428" fill="#a1aec0" font-family="sans-serif" font-size="24">Practical software. Thoughtful systems.</text>
<path d="m930 259 160 80-160 80-160-80z" fill="#241f26" stroke="#92515d"/><path d="m930 199 160 80-160 80-160-80z" fill="#29231e" stroke="#a2784f"/><path d="m930 129 160 80-160 80-160-80z" fill="#172943" stroke="#7aa7df"/>
<path d="m903 200-17 9 17 9m54-18 17 9-17 9m-20-26-15 34" fill="none" stroke="#b6d6ff" stroke-width="4"/>
<path d="M70 519h1060" stroke="#273341"/><text x="70" y="565" fill="#9faec2" font-family="sans-serif" font-size="18">Bangkok, Thailand</text><text x="1130" y="565" text-anchor="end" fill="#c8dcf7" font-family="sans-serif" font-size="18">thantsinnyan.vercel.app</text>
</svg>`;
await writeFile("public/images/og-portfolio.svg", social);
await sharp(Buffer.from(social)).png().toFile("public/images/og-portfolio.png");
console.log(
  "Generated TSN icons, social image, and optimized live-project screenshot.",
);
