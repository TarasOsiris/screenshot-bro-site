// A 24-bit PNG writer. canvas.toBlob() always adds an alpha channel in some
// browsers, and App Store Connect rejects pictures that have one, so the tools
// write the file themselves: 8-bit RGB, no alpha, compressed by the browser.

let crcTable: Uint32Array | undefined;

export function crc32(parts: Uint8Array[]): number {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (const part of parts) {
    for (let i = 0; i < part.length; i++) crc = crcTable[(crc ^ part[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array): Uint8Array[] {
  const head = new Uint8Array(8);
  new DataView(head.buffer).setUint32(0, data.length);
  for (let i = 0; i < 4; i++) head[4 + i] = type.charCodeAt(i);
  const tail = new Uint8Array(4);
  new DataView(tail.buffer).setUint32(0, crc32([head.subarray(4), data]));
  return [head, data, tail];
}

// Rows use the "Sub" or "Up" filter, whichever leaves the smaller differences.
function filteredRows({ width, height, data }: ImageData): Uint8Array<ArrayBuffer> {
  const stride = width * 3;
  const out = new Uint8Array((stride + 1) * height);
  const row = new Uint8Array(stride);
  const previous = new Uint8Array(stride);
  const sub = new Uint8Array(stride);
  const up = new Uint8Array(stride);
  for (let y = 0; y < height; y++) {
    for (let x = 0, s = y * width * 4, d = 0; x < width; x++, s += 4, d += 3) {
      row[d] = data[s];
      row[d + 1] = data[s + 1];
      row[d + 2] = data[s + 2];
    }
    let subCost = 0;
    let upCost = 0;
    for (let i = 0; i < stride; i++) {
      const a = (row[i] - (i >= 3 ? row[i - 3] : 0)) & 0xff;
      const b = (row[i] - previous[i]) & 0xff;
      sub[i] = a;
      up[i] = b;
      subCost += a < 128 ? a : 256 - a;
      upCost += b < 128 ? b : 256 - b;
    }
    const offset = y * (stride + 1);
    out[offset] = subCost <= upCost ? 1 : 2;
    out.set(subCost <= upCost ? sub : up, offset + 1);
    previous.set(row);
  }
  return out;
}

export async function encodePng24(image: ImageData): Promise<Blob> {
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, image.width);
  view.setUint32(4, image.height);
  header.set([8, 2, 0, 0, 0], 8); // 8 bits, color type 2 (RGB)
  const stream = new Blob([filteredRows(image)]).stream().pipeThrough(new CompressionStream("deflate"));
  const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
  const parts = [
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    ...chunk("IHDR", header),
    ...chunk("sRGB", new Uint8Array([0])),
    ...chunk("IDAT", compressed),
    ...chunk("IEND", new Uint8Array(0)),
  ];
  return new Blob(parts as BlobPart[], { type: "image/png" });
}
