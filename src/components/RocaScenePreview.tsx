import { useEffect, useRef, useState } from 'react';
import { Download, Eye, EyeOff, RefreshCw } from 'lucide-react';
import {
  ASSET_URLS,
  FOLIAGE_REGIONS,
  NEW_SPRITES,
  ORIGINAL_SPRITES,
  downloadCanvasAsPng,
  extractSpriteCanvas,
  loadImage,
} from '../utils/spriteProcessor';

type SceneMode = 'populated' | 'sparse';

function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface DrawItem {
  y: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

function drawUnifiedFoliageTree(
  ctx: CanvasRenderingContext2D,
  trunkCanvas: HTMLCanvasElement,
  foliageImg: HTMLImageElement,
  x: number,
  y: number,
  scale: number,
  regionIndex: number,
  flipX: boolean,
  rotationRad: number,
  panX: number,
  panY: number,
  showRegionBadge: boolean
) {
  const trunkW = 140 * scale;
  const trunkH = 190 * scale;

  ctx.save();
  ctx.translate(x, y);

  // Subtle ground shadow
  ctx.fillStyle = 'rgba(26, 42, 18, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, -4 * scale, 52 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw bottom trunk section from original tree sprite
  const srcTrunkY = Math.round(trunkCanvas.height * 0.50);
  const srcTrunkH = trunkCanvas.height - srcTrunkY;
  ctx.drawImage(
    trunkCanvas,
    0,
    srcTrunkY,
    trunkCanvas.width,
    srcTrunkH,
    -trunkW * 0.5,
    -trunkH * 0.56,
    trunkW,
    trunkH * 0.58
  );

  // Build organic cloud-like canopy silhouette matching the game's ink outline
  const crownCx = 0;
  const crownCy = -124 * scale;
  const lobes = [
    { dx: 0, dy: -38, r: 46 },
    { dx: -36, dy: -18, r: 38 },
    { dx: 38, dy: -16, r: 39 },
    { dx: -44, dy: 16, r: 34 },
    { dx: 42, dy: 18, r: 35 },
    { dx: -16, dy: 32, r: 34 },
    { dx: 18, dy: 30, r: 35 },
    { dx: 0, dy: 0, r: 50 },
  ];

  const traceCrownPath = (expandPx = 0) => {
    ctx.beginPath();
    for (const lobe of lobes) {
      const lx = crownCx + lobe.dx * scale;
      const ly = crownCy + lobe.dy * scale;
      const lr = lobe.r * scale + expandPx;
      ctx.moveTo(lx + lr, ly);
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
    }
  };

  // Outer crisp dark ink outline
  ctx.fillStyle = '#182112';
  traceCrownPath(3.5 * scale);
  ctx.fill();

  // Clip inside silhouette and fill with one of the 4 regions of the SAME foliage texture
  ctx.save();
  traceCrownPath(0);
  ctx.clip();

  const region = FOLIAGE_REGIONS[regionIndex % FOLIAGE_REGIONS.length];
  const sx = Math.round(region.crop.x * foliageImg.naturalWidth);
  const sy = Math.round(region.crop.y * foliageImg.naturalHeight);
  const sw = Math.round(region.crop.w * foliageImg.naturalWidth);
  const sh = Math.round(region.crop.h * foliageImg.naturalHeight);

  ctx.translate(crownCx, crownCy);
  ctx.rotate(rotationRad);
  ctx.scale(flipX ? -1 : 1, 1);

  const drawSize = 215 * scale;
  ctx.drawImage(
    foliageImg,
    sx,
    sy,
    sw,
    sh,
    -drawSize * 0.5 + panX * scale,
    -drawSize * 0.5 + panY * scale,
    drawSize,
    drawSize
  );

  // Subtle top-left sunlight & bottom-right canopy depth to blend seamlessly
  const shadeGrad = ctx.createLinearGradient(
    -75 * scale,
    -80 * scale,
    75 * scale,
    80 * scale
  );
  shadeGrad.addColorStop(0, 'rgba(255, 255, 210, 0.08)');
  shadeGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
  shadeGrad.addColorStop(1, 'rgba(15, 36, 12, 0.30)');
  ctx.fillStyle = shadeGrad;
  ctx.fillRect(-drawSize, -drawSize, drawSize * 2, drawSize * 2);
  ctx.restore();

  if (showRegionBadge) {
    ctx.fillStyle = 'rgba(20, 28, 18, 0.85)';
    ctx.beginPath();
    ctx.roundRect(-24, crownCy - 14, 48, 24, 6);
    ctx.fill();
    ctx.fillStyle = '#F7F8F3';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`R${regionIndex + 1}`, 0, crownCy - 2);
  }

  ctx.restore();
}

export function RocaScenePreview() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<SceneMode>('populated');
  const [seed, setSeed] = useState<number>(42);
  const [showRegions, setShowRegions] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function renderScene() {
      setLoading(true);
      setError(null);
      try {
        const allDefs = [...NEW_SPRITES, ...ORIGINAL_SPRITES];
        const [foliageImg, ...canvases] = await Promise.all([
          loadImage(ASSET_URLS.foliage4Regions),
          ...allDefs.map((def) => extractSpriteCanvas(def, true)),
        ]);

        if (cancelled) return;

        const sprites = new Map<string, HTMLCanvasElement>();
        allDefs.forEach((def, idx) => sprites.set(def.id, canvases[idx]));

        const canvas = canvasRef.current;
        if (!canvas) return;
        const W = 1280;
        const H = 680;
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rng = createRng(seed);

        // 1. Base meadow terrain matching the game's #8FB573 palette
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
        skyGrad.addColorStop(0, '#99BE7C');
        skyGrad.addColorStop(0.35, '#8FB573');
        skyGrad.addColorStop(1, '#7CA360');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);

        // Subtle rolling meadow bands
        ctx.fillStyle = 'rgba(116, 155, 86, 0.45)';
        ctx.beginPath();
        ctx.moveTo(0, 140);
        ctx.bezierCurveTo(320, 95, 680, 185, W, 120);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();

        // Dirt path winding through the roça (populated mode has richer trail)
        ctx.save();
        ctx.strokeStyle = mode === 'populated' ? '#B99262' : '#AC8A5E';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = mode === 'populated' ? 76 : 58;
        ctx.beginPath();
        ctx.moveTo(-40, 560);
        ctx.bezierCurveTo(310, 480, 520, 390, 790, 430);
        ctx.bezierCurveTo(980, 460, 1140, 340, 1320, 310);
        ctx.stroke();

        ctx.strokeStyle = '#CCA677';
        ctx.lineWidth = mode === 'populated' ? 46 : 34;
        ctx.stroke();
        ctx.restore();

        // Small pond in bottom-right corner when populated
        if (mode === 'populated') {
          ctx.save();
          ctx.fillStyle = '#4B7D56';
          ctx.beginPath();
          ctx.ellipse(1065, 575, 165, 78, -0.08, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#4E8CA6';
          ctx.strokeStyle = '#1E2C19';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(1065, 575, 150, 66, -0.08, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = 'rgba(173, 224, 240, 0.35)';
          ctx.beginPath();
          ctx.ellipse(1035, 558, 92, 30, -0.08, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        const drawQueue: DrawItem[] = [];

        const pushSprite = (
          id: string,
          x: number,
          y: number,
          scale: number,
          flipX = false
        ) => {
          const sp = sprites.get(id);
          if (!sp) return;
          const dw = sp.width * scale;
          const dh = sp.height * scale;
          drawQueue.push({
            y,
            draw: (c) => {
              c.save();
              c.translate(x, y);
              if (flipX) c.scale(-1, 1);
              c.drawImage(sp, -dw * 0.5, -dh, dw, dh);
              c.restore();
            },
          });
        };

        if (mode === 'sparse') {
          // Sparse "before" farm matching the user's complaint ("muita pouca coisa")
          const orig1 = sprites.get('orig_tree_1');
          const orig3 = sprites.get('orig_tree_3');
          if (orig1) {
            drawQueue.push({
              y: 255,
              draw: (c) => c.drawImage(orig1, 110, 45, 175, 220),
            });
          }
          if (orig3) {
            drawQueue.push({
              y: 280,
              draw: (c) => c.drawImage(orig3, 980, 60, 175, 220),
            });
          }
          pushSprite('orig_bush', 260, 360, 0.38);
          pushSprite('orig_grass', 640, 310, 0.34);
          pushSprite('orig_corn', 430, 565, 0.42);
        } else {
          // Richly populated roça combining original crops/trees + 4-region foliage + 12 new nature props
          const trunk1 = sprites.get('orig_tree_1')!;
          const trunk2 = sprites.get('orig_tree_2')!;

          const treePositions = [
            { x: 115, y: 255, s: 0.94, r: 0 },
            { x: 265, y: 215, s: 0.85, r: 1 },
            { x: 465, y: 195, s: 0.88, r: 2 },
            { x: 745, y: 205, s: 0.92, r: 3 },
            { x: 960, y: 230, s: 0.90, r: 0 },
            { x: 1155, y: 245, s: 0.98, r: 2 },
            { x: 95, y: 485, s: 1.02, r: 1 },
            { x: 1205, y: 445, s: 0.95, r: 3 },
          ];

          treePositions.forEach((t, idx) => {
            const regionIdx = (t.r + Math.floor(rng() * 4)) % 4;
            const flip = rng() > 0.5;
            const rot = (rng() - 0.5) * 0.48;
            const panX = (rng() - 0.5) * 26;
            const panY = (rng() - 0.5) * 26;
            const trunk = idx % 2 === 0 ? trunk1 : trunk2;
            drawQueue.push({
              y: t.y,
              draw: (c) =>
                drawUnifiedFoliageTree(
                  c,
                  trunk,
                  foliageImg,
                  t.x,
                  t.y,
                  t.s,
                  regionIdx,
                  flip,
                  rot,
                  panX,
                  panY,
                  showRegions
                ),
            });
          });

          // Wooden fence line framing the farm
          pushSprite('wooden_fence', 360, 320, 0.48);
          pushSprite('wooden_fence', 510, 315, 0.48);
          pushSprite('wooden_fence', 660, 318, 0.48);

          // Farm crops zone (corn, wheat, pumpkins, hay bales)
          pushSprite('orig_corn', 220, 425, 0.44);
          pushSprite('orig_corn', 275, 438, 0.40, true);
          pushSprite('orig_corn', 330, 420, 0.45);
          pushSprite('orig_wheat', 455, 410, 0.42);
          pushSprite('orig_wheat', 535, 418, 0.40, true);
          pushSprite('pumpkin_patch', 310, 615, 0.44);
          pushSprite('pumpkin_patch', 465, 625, 0.38, true);
          pushSprite('hay_bale', 770, 330, 0.42);
          pushSprite('hay_bale', 855, 345, 0.38, true);

          // Stepping stones along the dirt trail
          pushSprite('stepping_stones', 360, 505, 0.44);
          pushSprite('stepping_stones', 630, 435, 0.40, true);
          pushSprite('stepping_stones', 895, 445, 0.42);

          // Rocks, stumps, fallen logs, ferns & mushrooms
          pushSprite('mossy_boulder', 165, 345, 0.44);
          pushSprite('mossy_boulder', 1070, 315, 0.40, true);
          pushSprite('tree_stump', 595, 250, 0.42);
          pushSprite('tree_stump', 190, 595, 0.45, true);
          pushSprite('fallen_log', 845, 255, 0.46);
          pushSprite('wood_mushrooms', 575, 265, 0.38);
          pushSprite('wood_mushrooms', 240, 610, 0.36, true);
          pushSprite('forest_fern', 135, 290, 0.38);
          pushSprite('forest_fern', 895, 275, 0.36, true);
          pushSprite('forest_fern', 690, 550, 0.40);

          // Pond details (cattails & lilypads)
          pushSprite('cattails_reeds', 935, 560, 0.46);
          pushSprite('cattails_reeds', 1185, 545, 0.44, true);
          pushSprite('lilypads_flower', 1035, 595, 0.45);
          pushSprite('lilypads_flower', 1125, 580, 0.36, true);

          // Bushes, flowers, grass & clover scatter
          const scatterSpots = [
            { id: 'orig_berry_bush', x: 645, y: 240, s: 0.38 },
            { id: 'orig_bush', x: 350, y: 235, s: 0.38 },
            { id: 'orig_flowers', x: 545, y: 545, s: 0.36 },
            { id: 'orig_flowers', x: 755, y: 520, s: 0.34 },
            { id: 'orig_flowers', x: 1005, y: 365, s: 0.35 },
            { id: 'clover_pebbles', x: 485, y: 495, s: 0.38 },
            { id: 'clover_pebbles', x: 790, y: 615, s: 0.40 },
            { id: 'clover_pebbles', x: 1125, y: 390, s: 0.36 },
            { id: 'orig_grass', x: 240, y: 315, s: 0.34 },
            { id: 'orig_grass', x: 675, y: 375, s: 0.33 },
            { id: 'orig_grass', x: 880, y: 515, s: 0.35 },
          ];

          for (const item of scatterSpots) {
            const jx = item.x + (rng() - 0.5) * 18;
            const jy = item.y + (rng() - 0.5) * 12;
            pushSprite(item.id, jx, jy, item.s, rng() > 0.5);
          }
        }

        // Depth-sort by Y coordinate so foreground overlaps naturally
        drawQueue.sort((a, b) => a.y - b.y);
        for (const item of drawQueue) {
          item.draw(ctx);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Erro ao renderizar cena');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    renderScene();
    return () => {
      cancelled = true;
    };
  }, [mode, seed, showRegions]);

  const handleDownloadScene = () => {
    if (!canvasRef.current) return;
    downloadCanvasAsPng(
      canvasRef.current,
      mode === 'populated' ? 'roca_populada_preview.png' : 'roca_antiga_preview.png'
    );
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1B2419] text-balance">
            Prévia da Roça Populada
          </h1>
          <p className="text-sm text-[#4D5A49] max-w-2xl leading-relaxed">
            Comparação entre a roça original e a nova composição com 12 novos elementos de natureza e árvores usando uma única textura de folhas dividida em 4 regiões com espelhamento e rotação.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-1 rounded-lg bg-[#E9ECE3] border border-[#D7DDD0]">
            <button
              type="button"
              onClick={() => setMode('populated')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'populated'
                  ? 'bg-white text-[#1B2419] shadow-sm'
                  : 'text-[#4D5A49] hover:text-[#1B2419]'
              }`}
            >
              Roça Populada
            </button>
            <button
              type="button"
              onClick={() => setMode('sparse')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'sparse'
                  ? 'bg-white text-[#1B2419] shadow-sm'
                  : 'text-[#4D5A49] hover:text-[#1B2419]'
              }`}
            >
              Roça Antiga
            </button>
          </div>

          {mode === 'populated' && (
            <>
              <button
                type="button"
                onClick={() => setShowRegions((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showRegions
                    ? 'bg-[#2F6B3B] text-white border-[#2F6B3B]'
                    : 'bg-white text-[#1B2419] border-[#D7DDD0] hover:bg-[#EFF2EA]'
                }`}
              >
                {showRegions ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showRegions ? 'Ocultar Regiões R1–R4' : 'Mostrar Regiões R1–R4'}</span>
              </button>

              <button
                type="button"
                onClick={() => setSeed((s) => s + 13)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white text-[#1B2419] border border-[#D7DDD0] hover:bg-[#EFF2EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Misturar Natureza</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleDownloadScene}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#2F6B3B] text-white hover:bg-[#25572F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar Cena PNG</span>
          </button>
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-[#D7DDD0] bg-[#8FB573] shadow-sm">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#8FB573]/85 text-sm font-medium text-[#1B2419]">
            Renderizando sprites e texturas da roça...
          </div>
        )}
        {error ? (
          <div className="p-10 text-center text-sm text-red-900 bg-red-50">
            {error}
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className="w-full h-auto block aspect-[1280/680]"
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 text-sm text-[#4D5A49]">
        <div>
          <h3 className="font-semibold text-[#1B2419] mb-1">1 Textura, 4 Regiões Invisíveis</h3>
          <p className="leading-relaxed">
            As 8 árvores usam o mesmo arquivo de folhagem, mas cada copa recorta uma das 4 regiões com rotação, espelhamento horizontal e deslocamento UV.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#1B2419] mb-1">Camadas de Natureza e Vida</h3>
          <p className="leading-relaxed">
            Pedras com musgo, tocos, troncos caídos, samambaias, cogumelos, trevos, cerca de madeira, feno, abóboras e um lago com taboas e vitórias-régias.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[#1B2419] mb-1">Recorte Automático do Fundo</h3>
          <p className="leading-relaxed">
            O fundo verde-oliva é removido automaticamente pelas bordas dos contornos escuros, mantendo intacto o verde interno das folhas e da grama.
          </p>
        </div>
      </div>
    </section>
  );
}
