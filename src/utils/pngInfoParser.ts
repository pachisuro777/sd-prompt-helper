export interface ParsedPngInfo {
  positive: string;
  negative: string;
  settings: string;
  raw: string;
}

function readUint32BE(view: DataView, offset: number): number {
  return view.getUint32(offset, false);
}

function decodeText(bytes: Uint8Array, encoding: 'latin1' | 'utf-8'): string {
  return new TextDecoder(encoding).decode(bytes);
}

function parseParametersText(raw: string): ParsedPngInfo {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  const negMarker = '\nNegative prompt:';
  const stepsMarker = '\nSteps:';

  let positive = normalized;
  let negative = '';
  let settings = '';

  const negIdx = normalized.indexOf(negMarker);
  const stepsIdx = normalized.indexOf(stepsMarker);

  if (negIdx !== -1) {
    positive = normalized.slice(0, negIdx).trim();
    if (stepsIdx !== -1 && stepsIdx > negIdx) {
      negative = normalized.slice(negIdx + negMarker.length, stepsIdx).trim();
      settings = normalized.slice(stepsIdx + 1).trim();
    } else {
      negative = normalized.slice(negIdx + negMarker.length).trim();
    }
  } else if (stepsIdx !== -1) {
    positive = normalized.slice(0, stepsIdx).trim();
    settings = normalized.slice(stepsIdx + 1).trim();
  }

  return { positive, negative, settings, raw: normalized };
}

export async function extractPngInfo(file: File): Promise<ParsedPngInfo | null> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);

  // PNG シグネチャ検証 (89 50 4E 47 0D 0A 1A 0A)
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 8 || !pngSig.every((b, i) => bytes[i] === b)) {
    return null;
  }

  let offset = 8;
  while (offset + 8 <= bytes.length) {
    const length = readUint32BE(view, offset);
    const type = decodeText(bytes.subarray(offset + 4, offset + 8), 'latin1');
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;

    if (dataEnd > bytes.length) break;

    if (type === 'tEXt') {
      const chunkData = bytes.subarray(dataStart, dataEnd);
      const nullIdx = chunkData.indexOf(0);
      if (nullIdx !== -1) {
        const keyword = decodeText(chunkData.subarray(0, nullIdx), 'latin1');
        if (keyword === 'parameters') {
          const text = decodeText(chunkData.subarray(nullIdx + 1), 'latin1');
          return parseParametersText(text);
        }
      }
    } else if (type === 'iTXt') {
      const chunkData = bytes.subarray(dataStart, dataEnd);
      const nullIdx = chunkData.indexOf(0);
      if (nullIdx !== -1) {
        const keyword = decodeText(chunkData.subarray(0, nullIdx), 'latin1');
        if (keyword === 'parameters') {
          // iTXt: keyword\0 + compressionFlag(1) + compressionMethod(1) + langTag\0 + translatedKey\0 + text(UTF-8)
          const compressionFlag = chunkData[nullIdx + 1];
          if (compressionFlag === 0) {
            let p = nullIdx + 3;
            const langEnd = chunkData.indexOf(0, p);
            if (langEnd !== -1) {
              p = langEnd + 1;
              const transEnd = chunkData.indexOf(0, p);
              if (transEnd !== -1) {
                const text = decodeText(chunkData.subarray(transEnd + 1), 'utf-8');
                return parseParametersText(text);
              }
            }
          }
        }
      }
    }

    offset = dataEnd + 4; // CRC(4bytes) をスキップ
    if (type === 'IEND') break;
  }

  return null;
}