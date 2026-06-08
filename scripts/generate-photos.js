import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const photosDir = path.join(__dirname, '../public/photos');
const outFile = path.join(__dirname, '../src/data/photos.js');

const imageExt = /\.(jpe?g|png|webp|gif|heic)$/i;

const files = fs
  .readdirSync(photosDir)
  .filter((file) => imageExt.test(file))
  .sort((a, b) => {
    const numA = parseInt(a.split('-')[0], 10);
    const numB = parseInt(b.split('-')[0], 10);
    if (!Number.isNaN(numA) && !Number.isNaN(numB)) return numA - numB;
    return a.localeCompare(b);
  });

const entries = files
  .map(
    (file, index) =>
      `  { id: '${index + 1}', src: '/photos/${file}', alt: 'Grad party photo ${index + 1}' },`
  )
  .join('\n');

const content = `// Auto-generated from public/photos — run \`npm run photos\` after adding photos
export const photos = [
${entries}
];

export function getPhotoById(id) {
  return photos.find((photo) => photo.id === id);
}

export function getPhotoNeighbors(id) {
  const index = photos.findIndex((photo) => photo.id === id);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? photos[index - 1] : null,
    next: index < photos.length - 1 ? photos[index + 1] : null,
  };
}
`;

fs.writeFileSync(outFile, content);
console.log(`Generated ${files.length} photos in src/data/photos.js`);
