/* ============================================================================
   VEDIC PARIWAR — 100% Free Client-Side Image Compressor
   Protects Supabase Free 1 GB Storage by compressing photos to <= 200 KB
   ============================================================================ */

window.VedicImageCompress = {
  /**
   * Compress an image File to WebP/JPEG blob under targetKb (default 180 KB)
   * Zero paid APIs — uses native browser Canvas API.
   */
  async compress(file, { maxWidth = 1200, targetKb = 180, initialQuality = 0.82 } = {}) {
    if (!file || !file.type.startsWith('image/')) {
      throw new Error('केवल Image फ़ाइलें ही कंप्रेस की जा सकती हैं।');
    }
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      const objUrl = URL.createObjectURL(file);
      i.onload = () => {
        URL.revokeObjectURL(objUrl);
        resolve(i);
      };
      i.onerror = (err) => {
        URL.revokeObjectURL(objUrl);
        reject(err);
      };
      i.src = objUrl;
    });

    const scale = Math.min(1, maxWidth / img.width);
    const width = Math.round(img.width * scale);
    const height = Math.round(img.height * scale);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);

    const mime = 'image/webp';
    let quality = initialQuality;
    let blob = await new Promise((r) => canvas.toBlob(r, mime, quality));

    while (blob && blob.size > targetKb * 1024 && quality > 0.35) {
      quality = Math.max(0.35, quality - 0.1);
      blob = await new Promise((r) => canvas.toBlob(r, mime, quality));
    }

    return {
      blob,
      sizeKb: Math.round((blob ? blob.size : file.size) / 1024),
      originalKb: Math.round(file.size / 1024),
      width,
      height
    };
  }
};
