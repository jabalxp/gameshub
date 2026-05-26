import React, { useState, useRef } from 'react';
import { playSwordSlash, playPortalEnter } from '../utils/audio';

const DojoCard = ({ onHoverEnter }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Rotação máxima de 12 graus
    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHoverEnter('right');
    playSwordSlash();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleClick = (e) => {
    e.preventDefault();
    playPortalEnter();
    setTimeout(() => {
      window.open('https://frutaninja.vercel.app/', '_blank');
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
      className="relative w-full max-w-[420px] aspect-[4/5] cursor-pointer group rounded-3xl p-6 flex flex-col justify-between overflow-hidden border border-emerald-500/25 bg-gradient-to-br from-[#021810]/70 to-[#0e0712]/70 backdrop-blur-xl shadow-[0_0_30px_rgba(16,185,129,0.15)] hover:shadow-[0_0_50px_rgba(16,185,129,0.4)] transition-shadow duration-500 select-none"
    >
      {/* Glows de Luz Neon */}
      <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-emerald-500/20 blur-[60px] group-hover:bg-emerald-500/40 transition-colors duration-500"></div>
      <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-rose-500/20 blur-[60px] group-hover:bg-rose-500/40 transition-colors duration-500"></div>

      {/* Marca D'água Ninja de Fundo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none">
        <span className="font-neon font-black text-[7rem] tracking-widest text-emerald-400">DOJO</span>
      </div>

      {/* Cabeçalho do Card */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          {/* Luz de Sensor Ativo */}
          <span className={`w-2.5 h-2.5 rounded-full ${isHovered ? 'bg-[#10b981] shadow-[0_0_8px_#10b981] animate-ping' : 'bg-[#047857]'} transition-all duration-300`}></span>
          <span className="font-neon text-[10px] text-emerald-400 tracking-widest font-bold">SYSTEM ACTIVE</span>
        </div>
        <span className="font-neon text-[10px] font-extrabold tracking-widest text-rose-500 bg-rose-950/40 px-3 py-1 rounded-full border border-rose-500/30">
          RANKING LEADERBOARD
        </span>
      </div>

      {/* Centro: A Melancia Digital Neon sendo Cortada no Hover */}
      <div className="relative w-full aspect-[4/3] rounded-2xl border-4 border-emerald-950/60 bg-[#040c08] flex items-center justify-center overflow-hidden z-10 shadow-[inset_0_0_25px_rgba(0,0,0,0.9)]">
        
        {/* Grade de Radar do Dojo */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>

        {/* Efeito de Corte de Lâmina Brilhante (Slash line) que cruza diagonalmente no hover */}
        <div className={`absolute top-0 left-0 w-[150%] h-[150%] origin-center rotate-[45deg] bg-gradient-to-r from-transparent via-white/80 to-transparent translate-x-[-100%] translate-y-[-100%] z-20 transition-transform duration-500 pointer-events-none ${
          isHovered ? 'animate-[slash_0.4s_ease-out_forwards]' : ''
        }`} style={{
          height: '4px',
        }}></div>

        {/* Estilo Keyframe customizado para o corte */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slash {
            0% { transform: translate(-50%, -50%) rotate(-45deg) scaleX(0); opacity: 0; }
            30% { opacity: 1; }
            100% { transform: translate(50%, 50%) rotate(-45deg) scaleX(3); opacity: 0; }
          }
        `}} />

        {/* Melancia Interativa Cortável */}
        <div className="relative w-36 h-36 flex items-center justify-center transition-all duration-500">
          
          {/* Metade de Cima (Desliza para cima e esquerda) */}
          <div className={`absolute w-36 h-18 overflow-hidden transition-transform duration-500 ease-out ${
            isHovered ? '-translate-y-4 -translate-x-4 rotate-[-6deg]' : 'translate-y-0 translate-x-0 rotate-0'
          }`} style={{ top: 0 }}>
            {/* Casca Verde */}
            <div className="w-36 h-36 rounded-full border-8 border-emerald-500 bg-rose-500 relative shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              {/* Polpa Vermelha */}
              <div className="absolute inset-2 rounded-full border-4 border-rose-400 bg-rose-600 flex items-center justify-center">
                {/* Sementes Pretas Digitais */}
                <span className="absolute top-10 left-8 w-2 h-2 rounded-full bg-black/70 rotate-[30deg]"></span>
                <span className="absolute top-12 left-16 w-2 h-2 rounded-full bg-black/70 rotate-[-15deg]"></span>
                <span className="absolute top-10 right-8 w-2 h-2 rounded-full bg-black/70 rotate-[45deg]"></span>
              </div>
            </div>
          </div>

          {/* Metade de Baixo (Desliza para baixo e direita) */}
          <div className={`absolute w-36 h-18 overflow-hidden transition-transform duration-500 ease-out ${
            isHovered ? 'translate-y-4 translate-x-4 rotate-[6deg]' : 'translate-y-0 translate-x-0 rotate-0'
          }`} style={{ bottom: 0 }}>
            {/* Casca Verde */}
            <div className="w-36 h-36 rounded-full border-8 border-emerald-500 bg-rose-500 relative shadow-[0_0_20px_rgba(16,185,129,0.3)]" style={{ transform: 'translateY(-50%)' }}>
              {/* Polpa Vermelha */}
              <div className="absolute inset-2 rounded-full border-4 border-rose-400 bg-rose-600">
                {/* Sementes Pretas Digitais */}
                <span className="absolute bottom-10 left-10 w-2 h-2 rounded-full bg-black/70 rotate-[-30deg]"></span>
                <span className="absolute bottom-12 left-18 w-2 h-2 rounded-full bg-black/70 rotate-[10deg]"></span>
                <span className="absolute bottom-10 right-10 w-2 h-2 rounded-full bg-black/70 rotate-[-45deg]"></span>
              </div>
            </div>
          </div>

          {/* Respingos / Gotas de Suco Neon saindo do corte no Hover */}
          {isHovered && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="absolute w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping shadow-[0_0_10px_#f43f5e] -translate-y-6 -translate-x-12"></span>
              <span className="absolute w-2 h-2 rounded-full bg-rose-400 animate-ping shadow-[0_0_8px_#f43f5e] translate-y-8 translate-x-10"></span>
              <span className="absolute w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shadow-[0_0_8px_#10b981] -translate-y-8 translate-x-6"></span>
            </div>
          )}
        </div>

        {/* Informações Auxiliares do Dojo */}
        <div className="absolute bottom-2 left-4 right-4 flex justify-between text-[8px] text-emerald-500/70 font-neon">
          <span>BLADE CALIBRATION: OK</span>
          <span>SLICE TO ENTER RANKING</span>
        </div>
      </div>

      {/* Rodapé do Card */}
      <div className="flex justify-between items-end z-10">
        <div>
          <h4 className="font-neon font-black text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-rose-400">
            FRUTANINJA
          </h4>
          <p className="text-xs text-gray-400 font-medium mt-1">Championship Rankings</p>
        </div>

        {/* Símbolo de Katana / Dojo Estilizado */}
        <div className="relative w-12 h-12 flex items-center justify-center bg-emerald-950/40 rounded-xl border border-emerald-500/30 group-hover:border-rose-500/50 group-hover:bg-rose-950/20 transition-all duration-300">
          <span className="text-xl group-hover:rotate-[45deg] transition-transform duration-500">
            ⚔️
          </span>
        </div>
      </div>
      
      {/* Reflexo Vidro (Glassmorphism overlay) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-30 pointer-events-none"></div>
    </div>
  );
};

export default DojoCard;
