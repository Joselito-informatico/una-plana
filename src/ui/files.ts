export function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  // Safari necesita que la dirección siga viva un momento después del clic.
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** Recorta al centro y achica la foto: así cabe en el navegador y el PDF queda liviano. */
export async function shrinkPhoto(file: File, side = 400): Promise<string> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const crop = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = side;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('canvas');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, side, side);
  // Un poco más arriba del centro, donde suele estar la cara.
  context.drawImage(bitmap, (bitmap.width - crop) / 2, (bitmap.height - crop) * 0.3, crop, crop, 0, 0, side, side);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.86);
}
