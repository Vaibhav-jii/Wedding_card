/**
 * Standards-compliant ISO/IEC 18004 QR Code matrix generator (Versions 1–9, Byte mode, EC Level M).
 * Produces an exact boolean 2D matrix ready for crisp SVG rendering with zero external dependencies.
 */

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function buildRsGenerator(ecCount) {
  let poly = [1];
  for (let i = 0; i < ecCount; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function computeRsEc(dataBytes, ecCount) {
  const gen = buildRsGenerator(ecCount);
  const work = new Uint8Array(dataBytes.length + ecCount);
  work.set(dataBytes, 0);
  for (let i = 0; i < dataBytes.length; i += 1) {
    const coef = work[i];
    if (coef !== 0) {
      for (let j = 1; j < gen.length; j += 1) {
        work[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return Array.from(work.slice(dataBytes.length));
}

// Level M specifications (Versions 1–9): [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCenters]
const VERSION_SPECS_M = {
  1: { ec: 10, g1b: 1, g1d: 16, g2b: 0, g2d: 0, align: [] },
  2: { ec: 16, g1b: 1, g1d: 28, g2b: 0, g2d: 0, align: [6, 18] },
  3: { ec: 26, g1b: 1, g1d: 44, g2b: 0, g2d: 0, align: [6, 22] },
  4: { ec: 18, g1b: 2, g1d: 32, g2b: 0, g2d: 0, align: [6, 26] },
  5: { ec: 24, g1b: 2, g1d: 43, g2b: 0, g2d: 0, align: [6, 30] },
  6: { ec: 16, g1b: 4, g1d: 27, g2b: 0, g2d: 0, align: [6, 34] },
  7: { ec: 18, g1b: 4, g1d: 31, g2b: 0, g2d: 0, align: [6, 22, 38] },
  8: { ec: 22, g1b: 2, g1d: 38, g2b: 2, g2d: 39, align: [6, 24, 42] },
  9: { ec: 22, g1b: 3, g1d: 36, g2b: 2, g2d: 37, align: [6, 26, 46] },
};

const MASK_FNS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function computeFormatBits(maskIdx) {
  // EC Level M = 00 -> 5-bit data = (0b00 << 3) | maskIdx
  const data = maskIdx & 7;
  let rem = data << 10;
  const poly = 0x537;
  for (let bit = 14; bit >= 10; bit -= 1) {
    if (rem & (1 << bit)) {
      rem ^= poly << (bit - 10);
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function computeVersionBits(version) {
  let rem = version << 12;
  const poly = 0x1f25;
  for (let bit = 17; bit >= 12; bit -= 1) {
    if (rem & (1 << bit)) {
      rem ^= poly << (bit - 12);
    }
  }
  return (version << 12) | rem;
}

function encodeDataBits(bytes, totalDataBytes) {
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  const maxBits = totalDataBytes * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  pushBits(0, termLen);

  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j += 1) val = (val << 1) | bits[i + j];
    codewords.push(val);
  }

  let padToggle = 0;
  while (codewords.length < totalDataBytes) {
    codewords.push(padToggle === 0 ? 0xec : 0x11);
    padToggle ^= 1;
  }
  return codewords;
}

function interleaveBlocks(codewords, spec) {
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;

  for (let b = 0; b < spec.g1b; b += 1) {
    const slice = codewords.slice(offset, offset + spec.g1d);
    offset += spec.g1d;
    dataBlocks.push(slice);
    ecBlocks.push(computeRsEc(slice, spec.ec));
  }
  for (let b = 0; b < spec.g2b; b += 1) {
    const slice = codewords.slice(offset, offset + spec.g2d);
    offset += spec.g2d;
    dataBlocks.push(slice);
    ecBlocks.push(computeRsEc(slice, spec.ec));
  }

  const out = [];
  const maxDataLen = Math.max(spec.g1d, spec.g2d);
  for (let i = 0; i < maxDataLen; i += 1) {
    for (const blk of dataBlocks) {
      if (i < blk.length) out.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ec; i += 1) {
    for (const blk of ecBlocks) out.push(blk[i]);
  }
  return out;
}

function createFunctionGrid(version, align) {
  const size = 17 + version * 4;
  const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const reserved = Array.from({ length: size }, () => new Uint8Array(size));

  const setFixed = (r, c, dark) => {
    grid[r][c] = dark ? 1 : 0;
    reserved[r][c] = 1;
  };

  const placeFinder = (top, left) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const inBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        const inFinder = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        setFixed(r, c, inFinder && (inBorder || inCore));
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing strips
  for (let i = 8; i < size - 8; i += 1) {
    setFixed(6, i, i % 2 === 0);
    setFixed(i, 6, i % 2 === 0);
  }

  // Dark module
  setFixed(size - 8, 8, true);

  // Alignment patterns
  for (const rCenter of align) {
    for (const cCenter of align) {
      if (reserved[rCenter][cCenter]) continue;
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFixed(rCenter + dr, cCenter + dc, dark);
        }
      }
    }
  }

  // Reserve format info cells
  for (let i = 0; i <= 8; i += 1) {
    if (!reserved[8][i]) reserved[8][i] = 1;
    if (!reserved[i][8]) reserved[i][8] = 1;
  }
  for (let i = size - 8; i < size; i += 1) {
    reserved[8][i] = 1;
    if (i > size - 8) reserved[i][8] = 1;
  }

  // Version info blocks for V7+
  if (version >= 7) {
    const vBits = computeVersionBits(version);
    for (let i = 0; i < 18; i += 1) {
      const bit = Boolean((vBits >> i) & 1);
      const r = Math.floor(i / 3);
      const c = size - 11 + (i % 3);
      setFixed(r, c, bit);
      setFixed(c, r, bit);
    }
  }

  return { size, grid, reserved };
}

function writeFormatInfo(grid, size, maskIdx) {
  const fmt = computeFormatBits(maskIdx);
  for (let pos = 0; pos < 15; pos += 1) {
    // Bit 14 (MSB) starts at outer edge (8, 0) / (size-1, 8); bit 0 (LSB) ends at (0, 8) / (8, size-1)
    const bit = ((fmt >> (14 - pos)) & 1) === 1 ? 1 : 0;

    // Copy A: top-left finder perimeter
    if (pos < 6) grid[8][pos] = bit;
    else if (pos === 6) grid[8][7] = bit;
    else if (pos === 7) grid[8][8] = bit;
    else if (pos === 8) grid[7][8] = bit;
    else grid[14 - pos][8] = bit;

    // Copy B: bottom-left (pos 0..6) & top-right (pos 7..14)
    if (pos < 7) grid[size - 1 - pos][8] = bit;
    else grid[8][size - 15 + pos] = bit;
  }
}

function scorePenalty(grid, size) {
  let penalty = 0;

  // Rule 1: 5+ adjacent same-color modules in row or column
  for (let r = 0; r < size; r += 1) {
    let runR = 1;
    let runC = 1;
    for (let i = 1; i < size; i += 1) {
      runR = grid[r][i] === grid[r][i - 1] ? runR + 1 : 1;
      if (runR === 5) penalty += 3;
      else if (runR > 5) penalty += 1;

      runC = grid[i][r] === grid[i - 1][r] ? runC + 1 : 1;
      if (runC === 5) penalty += 3;
      else if (runC > 5) penalty += 1;
    }
  }

  // Rule 2: 2x2 uniform blocks
  for (let r = 0; r < size - 1; r += 1) {
    for (let c = 0; c < size - 1; c += 1) {
      const v = grid[r][c];
      if (grid[r][c + 1] === v && grid[r + 1][c] === v && grid[r + 1][c + 1] === v) {
        penalty += 3;
      }
    }
  }

  // Rule 3: 1011101 + 4 lights pattern in rows/cols
  const matchesPattern = (arr, start, pat) => {
    for (let k = 0; k < pat.length; k += 1) {
      if (arr[start + k] !== pat[k]) return false;
    }
    return true;
  };
  const patA = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
  const patB = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
  const colBuf = new Int8Array(size);
  for (let r = 0; r < size; r += 1) {
    for (let k = 0; k < size; k += 1) colBuf[k] = grid[k][r];
    for (let i = 0; i <= size - 11; i += 1) {
      if (matchesPattern(grid[r], i, patA) || matchesPattern(grid[r], i, patB)) penalty += 40;
      if (matchesPattern(colBuf, i, patA) || matchesPattern(colBuf, i, patB)) penalty += 40;
    }
  }

  // Rule 4: dark module balance around 50%
  let darkCount = 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) darkCount += grid[r][c];
  }
  const pct = (darkCount * 100) / (size * size);
  const k = Math.floor(Math.abs(pct - 50) / 5);
  penalty += k * 10;

  return penalty;
}

export function generateQrMatrix(text) {
  const bytes = Array.from(new TextEncoder().encode(text));

  let version = 1;
  let spec = VERSION_SPECS_M[1];
  while (version <= 9) {
    spec = VERSION_SPECS_M[version];
    const capBytes = spec.g1b * spec.g1d + spec.g2b * spec.g2d;
    if (2 + bytes.length <= capBytes) break;
    version += 1;
  }
  if (version > 9) {
    throw new Error('URL exceeds QR Version 9 capacity');
  }

  const totalDataBytes = spec.g1b * spec.g1d + spec.g2b * spec.g2d;
  const codewords = encodeDataBits(bytes, totalDataBytes);
  const streamBytes = interleaveBlocks(codewords, spec);

  const bitStream = [];
  for (const byte of streamBytes) {
    for (let b = 7; b >= 0; b -= 1) {
      bitStream.push((byte >> b) & 1);
    }
  }

  const { size, grid: baseGrid, reserved } = createFunctionGrid(version, spec.align);

  let bestMask = 0;
  let bestPenalty = Infinity;
  let bestGrid = null;

  for (let maskIdx = 0; maskIdx < 8; maskIdx += 1) {
    const candidate = baseGrid.map((row) => Int8Array.from(row));
    const maskFn = MASK_FNS[maskIdx];

    let bitIdx = 0;
    let dirUp = true;
    for (let colRight = size - 1; colRight > 0; colRight -= 2) {
      if (colRight === 6) colRight -= 1;
      for (let step = 0; step < size; step += 1) {
        const r = dirUp ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc += 1) {
          const c = colRight - dc;
          if (reserved[r][c]) continue;
          const rawBit = bitIdx < bitStream.length ? bitStream[bitIdx] : 0;
          bitIdx += 1;
          candidate[r][c] = rawBit ^ (maskFn(r, c) ? 1 : 0);
        }
      }
      dirUp = !dirUp;
    }

    writeFormatInfo(candidate, size, maskIdx);
    const p = scorePenalty(candidate, size);
    if (p < bestPenalty) {
      bestPenalty = p;
      bestMask = maskIdx;
      bestGrid = candidate;
    }
  }

  return bestGrid.map((row) => Array.from(row, (v) => v === 1));
}
