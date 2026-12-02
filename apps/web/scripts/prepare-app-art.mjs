import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const source = new URL("../../../images/", import.meta.url);
const output = new URL("../public/images/", import.meta.url);
const apps = ["camera-bot", "inspection", "patrol"];
const widths = [384, 640, 960];

await mkdir(output, { recursive: true });
await Promise.all(apps.map(async (app) => {
  const original = new URL(`${app}.png`, source);
  const sourceImage = await readFile(original);
  const image = sharp(sourceImage);
  await Promise.all([
    writeFile(new URL(`${app}.png`, output), sourceImage),
    ...widths.map((width) => image.clone()
      .resize(width, width * 9 / 16, { fit: "fill", kernel: "lanczos3" })
      .png()
      .toFile(fileURLToPath(new URL(`${app}-${width}.png`, output)))),
  ]);
}));
