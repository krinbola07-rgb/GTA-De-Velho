import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import {
  ASSET_URLS,
  NEW_SPRITES,
  ORIGINAL_SPRITES,
  SpriteDefinition,
  downloadCanvasAsPng,
  downloadUrlAsFile,
  extractSpriteCanvas,
} from '../utils/spriteProcessor';

type FilterCategory = 'todos' | 'natureza' | 'plantacao' | 'agua' | 'estrutura' | 'original';

interface RenderedSprite {
  def: SpriteDefinition;
  dataUrl: string;
  canvas: HTMLCanvasElement;
}

export function SpriteLibrary() {
  const [filter, setFilter] = useState<FilterCategory>('todos');
  const [transparentBg, setTransparentBg] = useState(true);
  const [items, setItems] = useState<RenderedSprite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function buildGallery() {
      setLoading(true);
      const defs = [...NEW_SPRITES, ...ORIGINAL_SPRITES];
      const results = await Promise.all(
        defs.map(async (def) => {
          const canvas = await extractSpriteCanvas(def, transparentBg);
          return {
            def,
            canvas,
            dataUrl: canvas.toDataURL('image/png'),
          };
        })
      );
      if (!cancelled) {
        setItems(results);
        setLoading(false);
      }
    }

    buildGallery();
    return () => {
      cancelled = true;
    };
  }, [transparentBg]);

  const visibleItems = items.filter((item) => {
    if (filter === 'todos') return item.def.category !== 'original';
    return item.def.category === filter;
  });

  const categoryLabels: Record<SpriteDefinition['category'], string> = {
    natureza: 'Natureza',
    plantacao: 'Plantação',
    agua: 'Brejo & Lago',
    estrutura: 'Estrutura',
    original: 'Original',
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1B2419] text-balance">
            Novas Texturas e Sprites Recortados
          </h2>
          <p className="text-sm text-[#4D5A49] max-w-2xl leading-relaxed">
            12 novos elementos criados no mesmo traço e paleta das folhas originais, já fatiados e prontos para baixar em PNG transparente ou em folha completa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTransparentBg((v) => !v)}
            className="px-3 py-2 text-xs font-medium rounded-lg bg-white text-[#1B2419] border border-[#D7DDD0] hover:bg-[#EFF2EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {transparentBg ? 'Fundo: Transparente' : 'Fundo: Verde Original'}
          </button>
          <button
            type="button"
            onClick={() =>
              downloadUrlAsFile(
                ASSET_URLS.natureRocksWood,
                'roca_sheet_natureza_madeira.png'
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#2F6B3B] text-white hover:bg-[#25572F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Folha Natureza</span>
          </button>
          <button
            type="button"
            onClick={() =>
              downloadUrlAsFile(
                ASSET_URLS.rocaCropsPond,
                'roca_sheet_plantacao_lago.png'
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#2F6B3B] text-white hover:bg-[#25572F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Folha Lago & Roça</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E9ECE3] border border-[#D7DDD0] w-fit">
        {(
          [
            ['todos', 'Novos (12)'],
            ['natureza', 'Natureza'],
            ['plantacao', 'Plantação'],
            ['agua', 'Brejo & Lago'],
            ['estrutura', 'Estrutura'],
            ['original', 'Originais (9)'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === key
                ? 'bg-white text-[#1B2419] shadow-sm'
                : 'text-[#4D5A49] hover:text-[#1B2419]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-16 text-center text-sm text-[#4D5A49]">
          Extraindo sprites e removendo fundo verde...
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {visibleItems.map(({ def, dataUrl, canvas }) => (
            <div
              key={def.id}
              className="rounded-xl border border-[#D7DDD0] bg-white overflow-hidden flex flex-col"
            >
              <div
                className={`h-44 flex items-center justify-center p-4 ${
                  transparentBg ? 'checkerboard-bg' : 'bg-[#8FB573]'
                }`}
              >
                <img
                  src={dataUrl}
                  alt={def.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="p-3.5 border-t border-[#ECEFE7] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#1B2419] truncate">
                    {def.name}
                  </div>
                  <div className="text-xs text-[#5D6A58] font-mono">
                    {categoryLabels[def.category]} · {canvas.width}×{canvas.height}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => downloadCanvasAsPng(canvas, `${def.id}.png`)}
                  aria-label={`Baixar ${def.name}`}
                  className="p-2 rounded-lg border border-[#D7DDD0] text-[#1B2419] hover:bg-[#EFF2EA] transition-colors shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
