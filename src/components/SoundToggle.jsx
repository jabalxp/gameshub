import React, { useState, useEffect } from 'react';
import { setMuteState, getMuteState, playGbaBeep } from '../utils/audio';

const SoundToggle = () => {
  const [muted, setMuted] = useState(getMuteState());

  const handleToggle = () => {
    const nextState = !muted;
    setMuted(nextState);
    setMuteState(nextState);
    
    // Toca um bipe se acabou de desmutar para dar feedback tátil/sonoro
    if (!nextState) {
      // Pequeno delay para garantir que o contexto de áudio inicializou
      setTimeout(() => {
        playGbaBeep();
      }, 50);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className="fixed top-6 right-6 z-50 flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full hover:border-purple-500/30 transition-all duration-300 group shadow-[0_0_15px_rgba(0,0,0,0.5)]"
      title={muted ? "Ativar som" : "Desativar som"}
    >
      {/* LED Indicador */}
      <span className={`relative flex h-3 w-3`}>
        {/* Efeito Glow para Ativo */}
        {!muted && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        )}
        <span className={`relative inline-flex rounded-full h-3 w-3 transition-colors duration-500 ${
          muted ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'
        }`}></span>
      </span>

      <span className="text-xs uppercase tracking-widest font-neon font-semibold text-gray-400 group-hover:text-white transition-colors duration-300">
        {muted ? "AUDIO OFF" : "AUDIO ON"}
      </span>

      {/* Ícone Minimalista de Onda */}
      <div className="flex items-center gap-[2px] h-3 w-4">
        <span className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
          muted ? 'h-1 text-red-500' : 'h-3 text-emerald-500 animate-[bounce_1.2s_infinite_100ms]'
        }`}></span>
        <span className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
          muted ? 'h-1 text-red-500' : 'h-2 text-emerald-500 animate-[bounce_1.2s_infinite_200ms]'
        }`}></span>
        <span className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
          muted ? 'h-1 text-red-500' : 'h-3 text-emerald-500 animate-[bounce_1.2s_infinite_300ms]'
        }`}></span>
        <span className={`w-[2px] bg-current rounded-full transition-all duration-300 ${
          muted ? 'h-1 text-red-500' : 'h-1 text-emerald-500 animate-[bounce_1.2s_infinite_400ms]'
        }`}></span>
      </div>
    </button>
  );
};

export default SoundToggle;
