import { useState } from 'react';
import { Download } from 'lucide-react';
import { FoliageRegionsStudio } from './components/FoliageRegionsStudio';
import { RocaScenePreview } from './components/RocaScenePreview';
import { SpriteLibrary } from './components/SpriteLibrary';
import { ASSET_URLS, downloadUrlAsFile } from './utils/spriteProcessor';

type ActiveTab = 'scene' | 'foliage' | 'sprites';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('scene');

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F2] text-[#1B2419]">
      <header className="border-b border-[#DCE1D6] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('scene');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#1B2419] whitespace-nowrap shrink-0"
          >
            Roça de Velho
          </a>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('scene')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'scene'
                  ? 'border-[#2F6B3B] text-[#1B2419]'
                  : 'border-transparent text-[#556351] hover:text-[#1B2419]'
              }`}
            >
              Cena da Roça
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('foliage')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'foliage'
                  ? 'border-[#2F6B3B] text-[#1B2419]'
                  : 'border-transparent text-[#556351] hover:text-[#1B2419]'
              }`}
            >
              Folha 4 Regiões
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('sprites')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'sprites'
                  ? 'border-[#2F6B3B] text-[#1B2419]'
                  : 'border-transparent text-[#556351] hover:text-[#1B2419]'
              }`}
            >
              Pacote de Sprites
            </button>
          </nav>

          <div className="shrink-0 hidden sm:block">
            <button
              type="button"
              onClick={() =>
                downloadUrlAsFile(
                  ASSET_URLS.foliage4Regions,
                  'roca_folhagem_4_regioes_atlas.png'
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#2F6B3B] rounded-lg hover:bg-[#25572F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Baixar Atlas Folha</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="rounded-xl border border-[#DCE1D6] bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#394536] leading-relaxed">
            <span className="font-semibold text-[#1B2419]">Sobre o arquivo no GitHub:</span>{' '}
            O projeto <span className="font-mono text-xs bg-[#EFF2EA] px-1.5 py-0.5 rounded">Roça de velho</span> ainda não está conectado neste espaço. Mande o link público do repositório no chat (e diga qual é a engine/formato do arquivo) para eu aplicar essas texturas e popular o mapa direto nele.
          </p>
        </div>

        {activeTab === 'scene' && <RocaScenePreview />}
        {activeTab === 'foliage' && <FoliageRegionsStudio />}
        {activeTab === 'sprites' && <SpriteLibrary />}
      </main>
    </div>
  );
}
