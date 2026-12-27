// Compresses src/assets images in place. Originals are kept in ./assets-original.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, 'src', 'assets');
const backup = path.join(__dirname, 'assets-original');

async function run(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { await run(file); continue; }
    if (!/\.(jpe?g|png)$/i.test(entry.name)) continue;

    const input = fs.readFileSync(file);
    const image = sharp(input).rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true });
    const isPng = (await sharp(input).metadata()).format === 'png';
    const output = await (isPng ? image.png({ palette: true, quality: 85 }) : image.jpeg({ quality: 78, mozjpeg: true })).toBuffer();
    if (output.length > input.length * 0.9) continue; // not worth changing

    const copy = path.join(backup, path.relative(root, file));
    fs.mkdirSync(path.dirname(copy), { recursive: true });
    if (!fs.existsSync(copy)) fs.writeFileSync(copy, input);
    fs.writeFileSync(file, output);
    console.log(`${path.relative(root, file)}: ${Math.round(input.length / 1024)} KB -> ${Math.round(output.length / 1024)} KB`);
  }
}

run(root).catch((error) => { console.error(error); process.exit(1); });
