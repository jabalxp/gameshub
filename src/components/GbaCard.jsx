import React, { useState, useRef } from 'react';
import { playGbaBeep, playPortalEnter } from '../utils/audio';

const GbaCard = ({ onHoverEnter }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // posição X dentro do elemento
    const y = e.clientY - rect.top;  // posição Y dentro do elemento
    
    // Centralizar coordenadas
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calcular rotação (máximo de 15 graus)
    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHoverEnter('left');
    playGbaBeep();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleClick = (e) => {
    e.preventDefault();
    playPortalEnter();
    // Pequena animação/transição antes de redirecionar
    setTimeout(() => {
      window.open('https://usakirkdon.vercel.app/', '_blank');
    }, 450);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.05 : 1})`,
        transition: isHovered ? 'none' : 'transform 0.5s ease',
      }}
      className="relative w-full max-w-[420px] aspect-[4/5] cursor-pointer group rounded-3xl p-6 flex flex-col justify-between overflow-hidden border border-cyan-500/25 bg-gradient-to-br from-indigo-950/60 to-purple-950/60 backdrop-blur-xl shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:shadow-[0_0_50px_rgba(6,182,212,0.4)] transition-shadow duration-500 select-none"
    >
      {/* Luz Neon Interna (Glow) */}
      <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-cyan-500/20 blur-[60px] group-hover:bg-cyan-500/40 transition-colors duration-500"></div>
      <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-fuchsia-500/20 blur-[60px] group-hover:bg-fuchsia-500/40 transition-colors duration-500"></div>

      {/* Marca D'água Retrô de Fundo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none">
        <span className="font-retro text-[8rem]">GBA</span>
      </div>

      {/* Topo do Card: Logo do GBA Estilizado */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          {/* LED de Energia Retrô */}
          <span className={`w-2.5 h-2.5 rounded-full ${isHovered ? 'bg-[#ff0055] shadow-[0_0_8px_#ff0055]' : 'bg-[#aa0033]'} transition-all duration-300`}></span>
          <span className="font-retro text-[10px] text-cyan-400 tracking-wider">A.POWER</span>
        </div>
        <span className="font-neon text-[10px] font-extrabold tracking-widest text-cyan-500 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-500/30">
          GBA CLASSIC
        </span>
      </div>

      {/* Meio: Tela do GBA Portátil */}
      <div className="relative w-full aspect-[4/3] rounded-2xl border-4 border-[#1c1c24] bg-[#0c0c10] p-4 flex flex-col items-center justify-center overflow-hidden z-10 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
        {/* Efeito CRT de TV Analógica */}
        <div className="crt-effect opacity-20"></div>

        {/* Brilho da Tela ao Ligar */}
        <div className={`absolute inset-0 bg-cyan-500/5 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>

        {/* Arte / Elementos de Jogo Retro */}
        <div className="flex flex-col items-center justify-center gap-4 transition-all duration-300">
          {/* Sprite do Personagem Pixelado Minimalista (CSS) */}
          <div className="relative flex flex-col items-center">
            {/* Personagem pixel estilizado */}
            <div className={`w-12 h-12 flex flex-wrap items-center justify-center bg-cyan-500/10 rounded-lg border border-cyan-500/40 relative ${isHovered ? 'animate-float' : ''}`}>
              <span className="font-retro text-cyan-400 text-lg">👾</span>
              {/* Sombra de pixel */}
              <div className="absolute -bottom-2 w-8 h-1 bg-black/40 rounded-full blur-[2px]"></div>
            </div>
          </div>

          {/* Nome do Jogo com Efeito Glitch */}
          <h3 className={`font-retro text-center leading-relaxed text-sm transition-all duration-300 ${
            isHovered ? 'text-fuchsia-400 glitch-text' : 'text-gray-400'
          }`} data-text="USAKIRKDON">
            USAKIRKDON
          </h3>

          {/* Subtítulo Retro */}
          <p className="font-retro text-[8px] text-gray-500 tracking-widest uppercase">
            {isHovered ? 'INSERT CART TO PLAY' : 'READY TO LOAD'}
          </p>
        </div>

        {/* Linhas decorativas laterais */}
        <div className="absolute bottom-2 left-4 right-4 flex justify-between text-[7px] text-gray-600 font-mono">
          <span>DOT MATRIX WITH STEREO SOUND</span>
          <span>SELECT - START</span>
        </div>
      </div>

      {/* Botões do Console Fictício */}
      <div className="flex justify-between items-end z-10">
        <div>
          <h4 className="font-neon font-black text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300">
            USAKIRKDON
          </h4>
          <p className="text-xs text-gray-400 font-medium mt-1">GBA Gaming Experience</p>
        </div>

        {/* Botões do D-Pad / Botões A/B Estilizados */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-1 items-center">
            <span className="font-retro text-[7px] text-gray-500">A</span>
            <button className="w-8 h-8 rounded-full bg-fuchsia-600/20 border border-fuchsia-500/40 flex items-center justify-center shadow-lg group-hover:bg-fuchsia-500 group-hover:text-white transition-all duration-300">
              <span className="font-retro text-xs text-fuchsia-400 group-hover:text-white">A</span>
            </button>
          </div>
          <div className="flex flex-col gap-1 items-center">
            <span className="font-retro text-[7px] text-gray-500">B</span>
            <button className="w-8 h-8 rounded-full bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center shadow-lg group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
              <span className="font-retro text-xs text-cyan-400 group-hover:text-white">B</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Reflexo Vidro (Glassmorphism overlay) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-30 pointer-events-none"></div>
    </div>
  );
};

export default GbaCard;
