import React, { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import SoundToggle from './components/SoundToggle';
import GbaCard from './components/GbaCard';
import DojoCard from './components/DojoCard';

function App() {
  const [activeZone, setActiveZone] = useState('neutral');

  // Mapear classes de background dependendo da zona de hover ativa
  const getBgClass = () => {
    switch (activeZone) {
      case 'left': // GBA Universo
        return 'from-[#070114] via-[#1a0530] to-[#0f021f]';
      case 'right': // Dojo Universo
        return 'from-[#010a06] via-[#021a11] to-[#120104]';
      default: // Neutro
        return 'from-[#030008] via-[#070d0a] to-[#030008]';
    }
  };

  return (
    <div className={`relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-gradient-to-tr ${getBgClass()} transition-colors duration-1000 p-6 md:p-12`}>
      
      {/* Grade Retrô GBA de Fundo (Exibida somente ao passar o mouse no card da esquerda) */}
      <div className={`grid-3d ${activeZone === 'left' ? 'opacity-100' : 'opacity-0'}`}></div>

      {/* Efeito CRT Retro para o universo GBA */}
      {activeZone === 'left' && <div className="crt-effect"></div>}

      {/* Partículas Canvas Interativas */}
      <ParticleBackground activeZone={activeZone} />

      {/* Controlador Global de Som */}
      <SoundToggle />

      {/* --- Cabeçalho Dinâmico --- */}
      <header className="w-full text-center z-10 flex flex-col items-center mt-4">
        {/* Subtítulo dinâmico acima do título principal */}
        <span className={`text-[10px] md:text-xs tracking-[0.3em] font-bold uppercase transition-all duration-500 mb-2 ${
          activeZone === 'left' ? 'text-fuchsia-400 font-retro' : 
          activeZone === 'right' ? 'text-emerald-400 font-neon' : 'text-purple-400/80 font-neon'
        }`}>
          {activeZone === 'left' ? 'RETRO ARCADE SIMULATOR' : 
           activeZone === 'right' ? 'CYBERPUNK LEADERBOARD' : 'SELECT YOUR DIMENSION'}
        </span>

        {/* Título Principal */}
        <h1 className="relative flex items-center justify-center min-h-[64px] select-none">
          {activeZone === 'neutral' && (
            <span className="font-neon font-black text-4xl md:text-6xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-200 to-emerald-400 drop-shadow-[0_0_20px_rgba(168,85,247,0.3)] animate-[float_4s_ease-in-out_infinite]">
              THE NEURAL GATE
            </span>
          )}

          {activeZone === 'left' && (
            <span className="font-retro text-2xl md:text-4xl text-fuchsia-400 glitch-text drop-shadow-[0_0_15px_rgba(240,74,244,0.5)]" data-text="KIRKDON ARCADE">
              KIRKDON ARCADE
            </span>
          )}

          {activeZone === 'right' && (
            <span className="font-neon font-black text-4xl md:text-6xl tracking-widest text-emerald-400 drop-shadow-[0_0_20px_#10b981] animate-pulse">
              NINJA DOJO
            </span>
          )}
        </h1>

        {/* Descritivo rápido do Portal */}
        <p className="text-gray-400 text-xs md:text-sm max-w-md mt-4 transition-colors duration-500 font-medium leading-relaxed">
          {activeZone === 'left' 
            ? 'Acesse a simulação clássica de GBA da UsaKirkdon. Uma aventura nostálgica espera por você.' 
            : activeZone === 'right' 
            ? 'Calibre sua lâmina digital e veja as maiores pontuações e rankings do FrutaNinja.' 
            : 'Mova o cursor do mouse e cruze os portais holográficos para se conectar com os universos do General.'}
        </p>
      </header>

      {/* --- Área de Seleção de Portais (Cards) --- */}
      <main className="w-full flex-grow flex items-center justify-center py-10 md:py-0 z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center justify-center w-full max-w-6xl px-4">
          
          {/* Card da Esquerda: GBA Realm */}
          <div className="w-full flex justify-center lg:justify-end">
            <GbaCard onHoverEnter={setActiveZone} />
          </div>

          {/* Divisor do Portal Central (Borda de Energia de Vidro) */}
          <div className="hidden lg:flex flex-col items-center justify-center h-48 w-[1px] relative">
            <div className={`absolute top-0 bottom-0 w-[2px] transition-all duration-700 ${
              activeZone === 'left' ? 'bg-gradient-to-b from-fuchsia-500 to-transparent shadow-[0_0_15px_#d946ef]' :
              activeZone === 'right' ? 'bg-gradient-to-b from-transparent to-emerald-500 shadow-[0_0_15px_#10b981]' :
              'bg-gradient-to-b from-purple-500/20 via-purple-500/40 to-purple-500/20'
            }`}></div>
            <span className={`text-[10px] font-neon tracking-widest font-extrabold px-3 py-1.5 rounded-full border bg-black/80 z-20 backdrop-blur-md transition-all duration-500 ${
              activeZone === 'left' ? 'border-fuchsia-500/40 text-fuchsia-400 shadow-[0_0_10px_rgba(240,74,244,0.3)]' :
              activeZone === 'right' ? 'border-emerald-500/40 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]' :
              'border-purple-500/20 text-purple-400/50'
            }`}>
              OR
            </span>
          </div>

          {/* Card da Direita: Dojo Realm */}
          <div className="w-full flex justify-center lg:justify-start">
            <DojoCard onHoverEnter={setActiveZone} />
          </div>

        </div>
      </main>

      {/* --- Rodapé Fino --- */}
      <footer className="w-full text-center py-4 z-10 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="h-[1px] w-8 bg-purple-500/30"></span>
          <p className="text-[10px] tracking-[0.2em] font-bold text-gray-500 font-neon">
            PREMIUM MULTIVERSE PORTAL
          </p>
          <span className="h-[1px] w-8 bg-purple-500/30"></span>
        </div>
        <p className="text-[9px] text-gray-600 font-mono tracking-wider">
          DESIGNED FOR GENERAL • ALL REALMS CONVERGED • 2026
        </p>
      </footer>

    </div>
  );
}

export default App;
