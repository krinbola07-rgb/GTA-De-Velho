import { useEffect, useRef, useState } from 'react';
import { Download, FlipHorizontal2, RotateCw } from 'lucide-react';
import {
  ASSET_URLS,
  FOLIAGE_REGIONS,
  downloadUrlAsFile,
  loadImage,
} from '../utils/spriteProcessor';

export function FoliageRegionsStudio() {
  const [flipPreview, setFlipPreview] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(12);
  const previewRefs = useRef<Array<HTMLCanvasElement | null>>([]);

  useEffect(() => {
    let cancelled = false;

    async function drawPreviews() {
      const foliageImg = await loadImage(ASSET_URLS.foliage4Regions);
      if (cancelled) return;

      FOLIAGE_REGIONS.forEach((region, idx) => {
        const canvas = previewRefs.current[idx];
        if (!canvas) return;
        const size = 260;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.clearRect(0, 0, size, size);

        // Organic tree silhouette mask
        const lobes = [
          { dx: 0, dy: -36, r: 48 },
          { dx: -38, dy: -14, r: 40 },
          { dx: 38, dy: -14, r: 40 },
          { dx: -44, dy: 20, r: 35 },
          { dx: 44, dy: 20, r: 35 },
          { dx: -16, dy: 38, r: 36 },
          { dx: 18, dy: 36, r: 36 },
          { dx: 0, dy: 4, r: 52 },
        ];

        const cx = size / 2;
        const cy = size / 2 + 4;

        const trace = (pad = 0) => {
          ctx.beginPath();
          for (const l of lobes) {
            ctx.moveTo(cx + l.dx + l.r + pad, cy + l.dy);
            ctx.arc(cx + l.dx, cy + l.dy, l.r + pad, 0, Math.PI * 2);
          }
        };

        ctx.fillStyle = '#182112';
        trace(4);
        ctx.fill();

        ctx.save();
        trace(0);
        ctx.clip();

        const sx = Math.round(region.crop.x * foliageImg.naturalWidth);
        const sy = Math.round(region.crop.y * foliageImg.naturalHeight);
        const sw = Math.round(region.crop.w * foliageImg.naturalWidth);
        const sh = Math.round(region.crop.h * foliageImg.naturalHeight);

        const angleSign = idx % 2 === 0 ? 1 : -1;
        const shouldFlip = flipPreview ? idx % 2 === 0 : idx % 2 === 1;

        ctx.translate(cx, cy);
        ctx.rotate(((rotationDeg * angleSign) * Math.PI) / 180);
        ctx.scale(shouldFlip ? -1 : 1, 1);

        const drawDim = 230;
        ctx.drawImage(
          foliageImg,
          sx,
          sy,
          sw,
          sh,
          -drawDim / 2,
          -drawDim / 2,
          drawDim,
          drawDim
        );
        ctx.restore();
      });
    }

    drawPreviews();
    return () => {
      cancelled = true;
    };
  }, [flipPreview, rotationDeg]);

  return (
    <section className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1B2419] text-balance">
            Textura Única de Folhagem em 4 Regiões
          </h2>
          <p className="text-sm text-[#4D5A49] max-w-2xl leading-relaxed">
            Em vez de carregar 4 texturas separadas, todas as árvores usam este único atlas quadrado dividido em 4 quadrantes UV. Com rotação e espelhamento, o jogador não percebe repetição.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setFlipPreview((f) => !f)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white text-[#1B2419] border border-[#D7DDD0] hover:bg-[#EFF2EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FlipHorizontal2 className="w-3.5 h-3.5" />
            <span>Inverter Espelhamento</span>
          </button>

          <button
            type="button"
            onClick={() => setRotationDeg((r) => (r >= 24 ? 0 : r + 8))}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white text-[#1B2419] border border-[#D7DDD0] hover:bg-[#EFF2EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Rotação ±{rotationDeg}°</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadUrlAsFile(
                ASSET_URLS.foliage4Regions,
                'roca_folhagem_4_regioes_atlas.png'
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#2F6B3B] text-white hover:bg-[#25572F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Baixar Textura Atlas</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="relative rounded-xl overflow-hidden border border-[#D7DDD0] bg-[#8FB573]">
            <img
              src={ASSET_URLS.foliage4Regions}
              alt="Atlas unificado de folhagem com 4 regiões"
              referrerPolicy="no-referrer"
              className="w-full h-auto block aspect-square object-cover"
            />
          </div>
          <p className="text-xs text-[#4D5A49]">
            Arquivo único 1:1 · 4 regiões distintas (Manhã, Mata, Sombra, Seca)
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FOLIAGE_REGIONS.map((region, idx) => (
            <div
              key={region.id}
              className="rounded-xl border border-[#D7DDD0] bg-white p-4 flex flex-col items-center text-center gap-3"
            >
              <canvas
                ref={(el) => {
                  previewRefs.current[idx] = el;
                }}
                className="w-44 h-44 block"
              />
              <div className="space-y-1 w-full">
                <div className="text-sm font-semibold text-[#1B2419]">
                  {region.label}
                </div>
                <div className="text-xs text-[#4D5A49]">{region.tone}</div>
                <div className="text-[11px] font-mono text-[#5D6A58] pt-1">
                  UV ({region.uv.u0.toFixed(2)}, {region.uv.v0.toFixed(2)}) → ({region.uv.u1.toFixed(2)}, {region.uv.v1.toFixed(2)})
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
