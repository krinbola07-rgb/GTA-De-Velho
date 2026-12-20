import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { FoliageRegionsStudio } from './components/FoliageRegionsStudio';
import { RocaScenePreview } from './components/RocaScenePreview';
import { SpriteLibrary } from './components/SpriteLibrary';

type ActiveTab = 'game' | 'scene' | 'foliage' | 'sprites';

export default function App() {
  const isStudio = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('studio');
  const [activeTab, setActiveTab] = useState<ActiveTab>('game');

  useEffect(() => {
    if (!isStudio) {
      window.location.replace('./Roca_do_Velho_Editado.html');
    }
  }, [isStudio]);

  if (!isStudio) {
    return (
      <div className="fixed inset-0 bg-[#9FD4F2] text-[#27425A] flex items-center justify-center font-bold text-lg">
        Carregando a roça…
      </div>
    );
  }

  const handleDownloadGame = () => {
    const link = document.createElement('a');
    link.href = './Roca_do_Velho_Editado.html';
    link.download = 'Roca_do_Velho (1).html';
    link.click();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F2] text-[#1B2419]">
      <header className="border-b border-[#DCE1D6] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('game');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#1B2419] whitespace-nowrap shrink-0"
          >
            Roça de Velho
          </a>

          <nav className="flex items-center gap-6 text-sm font-medium overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('game')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'game'
                  ? 'border-[#2F6B3B] text-[#1B2419]'
                  : 'border-transparent text-[#556351] hover:text-[#1B2419]'
              }`}
            >
              Jogar Roça 3D
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('scene')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'scene'
                  ? 'border-[#2F6B3B] text-[#1B2419]'
                  : 'border-transparent text-[#556351] hover:text-[#1B2419]'
              }`}
            >
              Prévia 2D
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
              onClick={handleDownloadGame}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#2F6B3B] rounded-lg hover:bg-[#25572F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Baixar HTML Editado</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {activeTab === 'game' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1B2419] text-balance">
                  Roca_do_Velho (1).html atualizado
                </h1>
                <p className="text-sm text-[#4D5A49]">
                  320 árvores com 1 única textura de folhas em 4 regiões, minimapa 3D quadrado minimalista (casas em cubos cinza e ruas pretas), celeiro, galinheiro, moinho, horta, açude, milharal, trigal e 1.800+ plantas 3D otimizadas.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadGame}
                className="sm:hidden inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#2F6B3B] rounded-lg hover:bg-[#25572F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar HTML Editado</span>
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#DCE1D6] bg-[#9FD4F2] shadow-sm">
              <iframe
                title="Roça do Velho 3D"
                src="./Roca_do_Velho_Editado.html"
                className="w-full h-[72vh] min-h-[520px] block border-0"
              />
            </div>
          </section>
        )}

        {activeTab === 'scene' && <RocaScenePreview />}
        {activeTab === 'foliage' && <FoliageRegionsStudio />}
        {activeTab === 'sprites' && <SpriteLibrary />}
      </main>
    </div>
  );
}
