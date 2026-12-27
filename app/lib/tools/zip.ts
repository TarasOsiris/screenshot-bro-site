import { crc32 } from "~/lib/tools/png";

export type ZipFile = { name: string; data: Blob | string };

// A ZIP without compression. The files inside are PNG and JPEG pictures, which
// do not get smaller, so a compression library would only add weight.
export async function createZip(files: ZipFile[]): Promise<Blob> {
  const encoder = new TextEncoder();
  const body: Uint8Array[] = [];
  const directory: Uint8Array[] = [];
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  let offset = 0;

  for (const file of files) {
    const name = encoder.encode(file.name);
    const data =
      typeof file.data === "string" ? encoder.encode(file.data) : new Uint8Array(await file.data.arrayBuffer());
    const crc = crc32([data]);
    // Fields that the local header and the central directory share.
    const shared = new DataView(new ArrayBuffer(26));
    shared.setUint16(0, 20, true); // version
    shared.setUint16(2, 0x0800, true); // UTF-8 names
    shared.setUint16(6, time, true);
    shared.setUint16(8, date, true);
    shared.setUint32(10, crc, true);
    shared.setUint32(14, data.length, true);
    shared.setUint32(18, data.length, true);
    shared.setUint16(22, name.length, true);
    const sharedBytes = new Uint8Array(shared.buffer);

    body.push(new Uint8Array([0x50, 0x4b, 3, 4]), sharedBytes, name, data);

    const rest = new DataView(new ArrayBuffer(14));
    rest.setUint32(10, offset, true);
    directory.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0]), sharedBytes, new Uint8Array(rest.buffer), name);
    offset += 30 + name.length + data.length;
  }

  const directorySize = directory.reduce((sum, part) => sum + part.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...body, ...directory, end.buffer] as BlobPart[], { type: "application/zip" });
}
