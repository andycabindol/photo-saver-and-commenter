import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { exiftool } from 'exiftool-vendored';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const photosDir = path.join(__dirname, '../public/photos');
const imageExt = /\.(jpe?g|png|webp|gif|heic)$/i;

const files = fs
  .readdirSync(photosDir)
  .filter((file) => imageExt.test(file));

let stripped = 0;

for (const file of files) {
  const filePath = path.join(photosDir, file);
  const existing = await exiftool.read(filePath);
  if (!existing.DateTimeOriginal && !existing.CreateDate && !existing.ModifyDate) continue;

  await exiftool.write(
    filePath,
    {
      DateTimeOriginal: null,
      CreateDate: null,
      ModifyDate: null,
    },
    ['-overwrite_original']
  );
  stripped += 1;
}

await exiftool.end();
console.log(`Stripped date metadata from ${stripped} photos (${files.length} total)`);
