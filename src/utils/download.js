export async function downloadPhoto(src, filename) {
  const response = await fetch(src);
  if (!response.ok) throw new Error('Could not load photo');

  const blob = await response.blob();
  const name = filename || src.split('/').pop() || 'photo.jpg';
  const file = new File([blob], name, { type: blob.type || 'image/jpeg' });

  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: name });
    return 'shared';
  }

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
  return 'downloaded';
}
