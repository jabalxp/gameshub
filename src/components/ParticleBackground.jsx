import React, { useEffect, useRef, useState } from 'react';

const ParticleBackground = ({ activeZone }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, speed: 0 });
  const slashesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Ajustar tamanho do canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Rastrear mouse para velocidade e trilha de cortes (slash)
    const handleMouseMove = (e) => {
      const mouse = mouseRef.current;
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Calcular velocidade do mouse para criar cortes
      const dx = mouse.x - mouse.lastX;
      const dy = mouse.y - mouse.lastY;
      mouse.speed = Math.sqrt(dx * dx + dy * dy);

      // No lado direito (FrutaNinja), se o mouse mover rápido, gera uma lâmina (slash)
      if (activeZone === 'right' && mouse.speed > 15) {
        slashesRef.current.push({
          x1: mouse.lastX,
          y1: mouse.lastY,
          x2: mouse.x,
          y2: mouse.y,
          alpha: 1.0,
          color: Math.random() > 0.5 ? '#10b981' : '#ef4444', // Verde ou Vermelho
          width: Math.random() * 3 + 2,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Sistema de partículas
    const particles = [];
    const maxParticles = 60;

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height + canvas.height * 0.1;
        this.size = Math.random() * 4 + 2;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * -1.5 - 0.5; // Sobem por padrão
        this.color = '';
        this.type = 'square'; // 'square' para GBA, 'leaf' para Dojo
        this.alpha = Math.random() * 0.5 + 0.2;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = Math.random() * 0.05 - 0.025;
      }

      update(zone) {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Se saiu da tela, reseta embaixo ou no topo
        if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
          this.reset();
          if (zone === 'right') {
            this.y = -10; // Caem no dojo
            this.speedY = Math.random() * 1.5 + 1.0;
            this.speedX = Math.random() * 1 - 0.5;
          } else {
            this.y = canvas.height + 10; // Sobem no GBA
            this.speedY = Math.random() * -1.2 - 0.4;
          }
        }

        // Definir comportamento com base na zona ativa
        if (zone === 'left') {
          // Lado GBA: Partículas quadradas, sobem devagar
          this.type = 'square';
          this.color = Math.random() > 0.6 ? '#d946ef' : '#3b82f6'; // Roxo ou Azul neon
        } else {
          // Lado Dojo/Ninja: Folhas caindo e girando
          this.type = 'leaf';
          this.angle += this.spin;
          this.color = Math.random() > 0.5 ? '#10b981' : '#f43f5e'; // Verde-folha ou Vermelho-melancia
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;

        if (this.type === 'square') {
          // Quadrado retrô pixel
          ctx.fillRect(this.x, this.y, this.size, this.size);
        } else {
          // Folha/Semente caindo em rotação
          ctx.translate(this.x, this.y);
          ctx.rotate(this.angle);
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size * 1.8, this.size * 0.8, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // Inicializar partículas
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Loop de renderização
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Desenhar partículas
      particles.forEach((p) => {
        p.update(activeZone);
        p.draw();
      });

      // 2. Desenhar e atenuar os cortes (slashes) no Dojo
      if (activeZone === 'right') {
        const slashes = slashesRef.current;
        for (let i = slashes.length - 1; i >= 0; i--) {
          const s = slashes[i];
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width;
          ctx.lineCap = 'round';
          ctx.shadowBlur = 15;
          ctx.shadowColor = s.color;
          ctx.globalAlpha = s.alpha;
          ctx.stroke();
          ctx.restore();

          // Atenuar
          s.alpha -= 0.08;
          s.width *= 0.9;

          // Remover se sumiu
          if (s.alpha <= 0) {
            slashes.splice(i, 1);
          }
        }
      } else {
        // Limpa cortes se mudar de tela
        slashesRef.current = [];
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Limpeza
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeZone]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0 transition-all duration-1000"
    />
  );
};

export default ParticleBackground;
