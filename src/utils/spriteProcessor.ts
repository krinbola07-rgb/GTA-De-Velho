export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SpriteDefinition {
  id: string;
  name: string;
  category: 'natureza' | 'plantacao' | 'agua' | 'estrutura' | 'original';
  sheetUrl: string;
  rect: CropRect;
  interiorKeySeeds?: Array<{ rx: number; ry: number }>;
}

export const ASSET_URLS = {
  origTrees: './assets/aistudio/sheet1_27b36547.png',
  origPlants: './assets/aistudio/sheet2_a19d146f.png',
  foliage4Regions: './src/assets/images/foliage_4regions_sheet_1797731149073.jpg',
  natureRocksWood: './src/assets/images/nature_rocks_wood_sheet_1797731150167.jpg',
  rocaCropsPond: './src/assets/images/roca_crops_pond_sheet_1797731151221.jpg',
} as const;

export const NEW_SPRITES: SpriteDefinition[] = [
  {
    id: 'mossy_boulder',
    name: 'Pedra com Musgo',
    category: 'natureza',
    sheetUrl: ASSET_URLS.natureRocksWood,
    rect: { x: 0.02, y: 0.04, w: 0.30, h: 0.44 },
  },
  {
    id: 'tree_stump',
    name: 'Toco de Árvore',
    category: 'natureza',
    sheetUrl: ASSET_URLS.natureRocksWood,
    rect: { x: 0.34, y: 0.04, w: 0.30, h: 0.44 },
  },
  {
    id: 'fallen_log',
    name: 'Tronco Caído',
    category: 'natureza',
    sheetUrl: ASSET_URLS.natureRocksWood,
    rect: { x: 0.66, y: 0.06, w: 0.32, h: 0.42 },
  },
  {
    id: 'wooden_fence',
    name: 'Cerca de Madeira',
    category: 'estrutura',
    sheetUrl: ASSET_URLS.natureRocksWood,
    rect: { x: 0.02, y: 0.51, w: 0.36, h: 0.44 },
    interiorKeySeeds: [
      { rx: 0.5, ry: 0.35 },
      { rx: 0.5, ry: 0.62 },
    ],
  },
  {
    id: 'forest_fern',
    name: 'Samambaia',
    category: 'natureza',
    sheetUrl: ASSET_URLS.natureRocksWood,
    rect: { x: 0.40, y: 0.51, w: 0.31, h: 0.45 },
  },
  {
    id: 'wood_mushrooms',
    name: 'Cogumelos',
    category: 'natureza',
    sheetUrl: ASSET_URLS.natureRocksWood,
    rect: { x: 0.74, y: 0.56, w: 0.22, h: 0.38 },
  },
  {
    id: 'pumpkin_patch',
    name: 'Abóboras na Rama',
    category: 'plantacao',
    sheetUrl: ASSET_URLS.rocaCropsPond,
    rect: { x: 0.02, y: 0.12, w: 0.35, h: 0.38 },
  },
  {
    id: 'cattails_reeds',
    name: 'Taboas (Brejo)',
    category: 'agua',
    sheetUrl: ASSET_URLS.rocaCropsPond,
    rect: { x: 0.39, y: 0.08, w: 0.23, h: 0.42 },
  },
  {
    id: 'hay_bale',
    name: 'Fardo de Feno',
    category: 'estrutura',
    sheetUrl: ASSET_URLS.rocaCropsPond,
    rect: { x: 0.69, y: 0.12, w: 0.29, h: 0.37 },
  },
  {
    id: 'stepping_stones',
    name: 'Pedras de Caminho',
    category: 'estrutura',
    sheetUrl: ASSET_URLS.rocaCropsPond,
    rect: { x: 0.03, y: 0.58, w: 0.31, h: 0.34 },
  },
  {
    id: 'lilypads_flower',
    name: 'Vitórias-Régias',
    category: 'agua',
    sheetUrl: ASSET_URLS.rocaCropsPond,
    rect: { x: 0.39, y: 0.60, w: 0.24, h: 0.32 },
  },
  {
    id: 'clover_pebbles',
    name: 'Trevos e Pedrinhas',
    category: 'natureza',
    sheetUrl: ASSET_URLS.rocaCropsPond,
    rect: { x: 0.72, y: 0.56, w: 0.22, h: 0.36 },
  },
];

export const ORIGINAL_SPRITES: SpriteDefinition[] = [
  {
    id: 'orig_tree_1',
    name: 'Árvore Cheia',
    category: 'original',
    sheetUrl: ASSET_URLS.origTrees,
    rect: { x: 0.04, y: 0.07, w: 0.27, h: 0.90 },
  },
  {
    id: 'orig_tree_2',
    name: 'Árvore Galhos',
    category: 'original',
    sheetUrl: ASSET_URLS.origTrees,
    rect: { x: 0.38, y: 0.07, w: 0.27, h: 0.90 },
  },
  {
    id: 'orig_tree_3',
    name: 'Árvore Outono',
    category: 'original',
    sheetUrl: ASSET_URLS.origTrees,
    rect: { x: 0.70, y: 0.10, w: 0.28, h: 0.87 },
  },
  {
    id: 'orig_bush',
    name: 'Arbusto',
    category: 'original',
    sheetUrl: ASSET_URLS.origPlants,
    rect: { x: 0.01, y: 0.05, w: 0.15, h: 0.45 },
  },
  {
    id: 'orig_berry_bush',
    name: 'Arbusto Frutas',
    category: 'original',
    sheetUrl: ASSET_URLS.origPlants,
    rect: { x: 0.16, y: 0.05, w: 0.16, h: 0.45 },
  },
  {
    id: 'orig_grass',
    name: 'Capim Alto',
    category: 'original',
    sheetUrl: ASSET_URLS.origPlants,
    rect: { x: 0.32, y: 0.03, w: 0.15, h: 0.47 },
  },
  {
    id: 'orig_flowers',
    name: 'Flores Silvestres',
    category: 'original',
    sheetUrl: ASSET_URLS.origPlants,
    rect: { x: 0.48, y: 0.03, w: 0.16, h: 0.47 },
  },
  {
    id: 'orig_corn',
    name: 'Pé de Milho',
    category: 'original',
    sheetUrl: ASSET_URLS.origPlants,
    rect: { x: 0.64, y: 0.0, w: 0.13, h: 0.98 },
  },
  {
    id: 'orig_wheat',
    name: 'Trigo / Capim Dourado',
    category: 'original',
    sheetUrl: ASSET_URLS.origPlants,
    rect: { x: 0.79, y: 0.0, w: 0.16, h: 0.66 },
  },
];

export interface FoliageRegion {
  id: string;
  label: string;
  tone: string;
  uv: { u0: number; v0: number; u1: number; v1: number };
  crop: CropRect;
}

export const FOLIAGE_REGIONS: FoliageRegion[] = [
  {
    id: 'q1',
    label: 'Região 1 · Sol da Manhã',
    tone: 'Verde-limão iluminado',
    uv: { u0: 0.025, v0: 0.025, u1: 0.475, v1: 0.475 },
    crop: { x: 0.025, y: 0.025, w: 0.45, h: 0.45 },
  },
  {
    id: 'q2',
    label: 'Região 2 · Mata Média',
    tone: 'Verde-folha clássico',
    uv: { u0: 0.525, v0: 0.025, u1: 0.975, v1: 0.475 },
    crop: { x: 0.525, y: 0.025, w: 0.45, h: 0.45 },
  },
  {
    id: 'q3',
    label: 'Região 3 · Sombra Densa',
    tone: 'Verde-floresta profundo',
    uv: { u0: 0.025, v0: 0.525, u1: 0.475, v1: 0.975 },
    crop: { x: 0.025, y: 0.525, w: 0.45, h: 0.45 },
  },
  {
    id: 'q4',
    label: 'Região 4 · Beira Seca',
    tone: 'Oliva dourado aquecido',
    uv: { u0: 0.525, v0: 0.525, u1: 0.975, v1: 0.975 },
    crop: { x: 0.525, y: 0.525, w: 0.45, h: 0.45 },
  },
];

const imagePromiseCache = new Map<string, Promise<HTMLImageElement>>();

export function loadImage(url: string): Promise<HTMLImageElement> {
  const existing = imagePromiseCache.get(url);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Falha ao carregar imagem: ${url}`));
    img.src = url;
  });
  imagePromiseCache.set(url, promise);
  return promise;
}

const spriteCanvasCache = new Map<string, Promise<HTMLCanvasElement>>();

function colorDistSq(
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number
): number {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return dr * dr + dg * dg + db * db;
}

/**
 * Extracts a sprite region and removes the flat sage-green backdrop via
 * edge flood-fill so interior green foliage inside dark outlines stays intact.
 */
export function extractSpriteCanvas(
  sprite: SpriteDefinition,
  removeBg = true
): Promise<HTMLCanvasElement> {
  const cacheKey = `${sprite.id}_${removeBg ? 'nobg' : 'raw'}`;
  const cached = spriteCanvasCache.get(cacheKey);
  if (cached) return cached;

  const promise = (async () => {
    const img = await loadImage(sprite.sheetUrl);
    const sx = Math.round(sprite.rect.x * img.naturalWidth);
    const sy = Math.round(sprite.rect.y * img.naturalHeight);
    const sw = Math.max(1, Math.round(sprite.rect.w * img.naturalWidth));
    const sh = Math.max(1, Math.round(sprite.rect.h * img.naturalHeight));

    const canvas = document.createElement('canvas');
    canvas.width = sw;
    canvas.height = sh;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return canvas;

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    if (!removeBg) return canvas;

    const imgData = ctx.getImageData(0, 0, sw, sh);
    const data = imgData.data;

    // Sample background color from corner pixels
    const bgR = data[0];
    const bgG = data[1];
    const bgB = data[2];
    const thresholdSq = 46 * 46;

    const visited = new Uint8Array(sw * sh);
    const queue = new Int32Array(sw * sh);
    let head = 0;
    let tail = 0;

    const trySeed = (x: number, y: number) => {
      if (x < 0 || x >= sw || y < 0 || y >= sh) return;
      const idx = y * sw + x;
      if (visited[idx]) return;
      const p = idx * 4;
      if (colorDistSq(data[p], data[p + 1], data[p + 2], bgR, bgG, bgB) <= thresholdSq) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < sw; x++) {
      trySeed(x, 0);
      trySeed(x, sh - 1);
    }
    for (let y = 0; y < sh; y++) {
      trySeed(0, y);
      trySeed(sw - 1, y);
    }

    if (sprite.interiorKeySeeds) {
      for (const seed of sprite.interiorKeySeeds) {
        trySeed(Math.round(seed.rx * sw), Math.round(seed.ry * sh));
      }
    }

    while (head < tail) {
      const idx = queue[head++];
      const p = idx * 4;
      data[p + 3] = 0;

      const x = idx % sw;
      const y = (idx - x) / sw;

      if (x > 0) trySeed(x - 1, y);
      if (x + 1 < sw) trySeed(x + 1, y);
      if (y > 0) trySeed(x, y - 1);
      if (y + 1 < sh) trySeed(x, y + 1);
    }

    // Soften 1px fringe bordering transparent background
    for (let y = 1; y < sh - 1; y++) {
      for (let x = 1; x < sw - 1; x++) {
        const idx = y * sw + x;
        const p = idx * 4;
        if (data[p + 3] === 0) continue;
        const hasTransparentNeighbor =
          data[(idx - 1) * 4 + 3] === 0 ||
          data[(idx + 1) * 4 + 3] === 0 ||
          data[(idx - sw) * 4 + 3] === 0 ||
          data[(idx + sw) * 4 + 3] === 0;
        if (hasTransparentNeighbor) {
          const dist = Math.sqrt(colorDistSq(data[p], data[p + 1], data[p + 2], bgR, bgG, bgB));
          if (dist < 62) {
            data[p + 3] = Math.round(((dist - 20) / 42) * 180);
            if (data[p + 3] < 0) data[p + 3] = 0;
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // Tight crop to non-transparent bounds
    let minX = sw;
    let minY = sh;
    let maxX = 0;
    let maxY = 0;
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        if (data[(y * sw + x) * 4 + 3] > 15) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX > minX && maxY > minY) {
      const pad = 4;
      const cx = Math.max(0, minX - pad);
      const cy = Math.max(0, minY - pad);
      const cw = Math.min(sw - cx, maxX - minX + 1 + pad * 2);
      const ch = Math.min(sh - cy, maxY - minY + 1 + pad * 2);
      const trimmed = document.createElement('canvas');
      trimmed.width = cw;
      trimmed.height = ch;
      const tCtx = trimmed.getContext('2d');
      if (tCtx) {
        tCtx.drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);
        return trimmed;
      }
    }

    return canvas;
  })();

  spriteCanvasCache.set(cacheKey, promise);
  return promise;
}

export function downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function downloadUrlAsFile(url: string, filename: string): Promise<void> {
  const img = await loadImage(url);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.drawImage(img, 0, 0);
  downloadCanvasAsPng(canvas, filename);
}
