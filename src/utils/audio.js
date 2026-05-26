// Gerenciador de Áudio Sintetizado via Web Audio API para o Hub do General
// Livre de downloads de arquivos de áudio externos, ultra-leve e responsivo.

let audioCtx = null;
let isMuted = true;

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

export const setMuteState = (state) => {
  isMuted = state;
  if (!isMuted) {
    initAudio();
  }
};

export const getMuteState = () => isMuted;

// Gera um ruído branco para o efeito de espada (Fruit Ninja Swosh)
const createWhiteNoiseBuffer = () => {
  if (!audioCtx) return null;
  const bufferSize = audioCtx.sampleRate * 0.35; // 0.35 segundos de som
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
};

// Efeito de bipe 8-bit nostálgico de GBA/GameBoy
export const playGbaBeep = () => {
  if (isMuted) return;
  initAudio();
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  // Som característico de GBA: Onda quadrada (retro) ou triangular
  osc.type = 'square';
  
  const now = audioCtx.currentTime;
  
  // Sequência rápida de duas frequências (arpeggio clássico)
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.setValueAtTime(300, now + 0.04);
  osc.frequency.setValueAtTime(600, now + 0.08);
  
  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  
  osc.start(now);
  osc.stop(now + 0.2);
};

// Efeito Swosh de espada afiada cortando o ar (Dojo/Fruit Ninja)
export const playSwordSlash = () => {
  if (isMuted) return;
  initAudio();
  
  const noiseBuffer = createWhiteNoiseBuffer();
  if (!noiseBuffer) return;
  
  const noiseNode = audioCtx.createBufferSource();
  noiseNode.buffer = noiseBuffer;
  
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  
  const gain = audioCtx.createGain();
  
  noiseNode.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  
  // O filtro desliza rapidamente simulando o movimento da espada
  filter.frequency.setValueAtTime(100, now);
  filter.frequency.exponentialRampToValueAtTime(8000, now + 0.12);
  filter.frequency.exponentialRampToValueAtTime(150, now + 0.32);
  filter.Q.setValueAtTime(3.0, now);
  
  // Envelope de volume rápido e fluido
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.12, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  
  noiseNode.start(now);
  noiseNode.stop(now + 0.35);
};

// Som ao clicar nos cards para carregar um portal
export const playPortalEnter = () => {
  if (isMuted) return;
  initAudio();
  
  const now = audioCtx.currentTime;
  
  // Som GBA
  const osc1 = audioCtx.createOscillator();
  const gain1 = audioCtx.createGain();
  osc1.type = 'sine';
  osc1.connect(gain1);
  gain1.connect(audioCtx.destination);
  
  osc1.frequency.setValueAtTime(200, now);
  osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.5);
  
  gain1.gain.setValueAtTime(0.08, now);
  gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
  
  osc1.start(now);
  osc1.stop(now + 0.6);
  
  // Som de ruído simulando energia
  const noiseBuffer = createWhiteNoiseBuffer();
  if (noiseBuffer) {
    const noise = audioCtx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(4000, now + 0.4);
    
    const gain2 = audioCtx.createGain();
    noise.connect(filter);
    filter.connect(gain2);
    gain2.connect(audioCtx.destination);
    
    gain2.gain.setValueAtTime(0.04, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    
    noise.start(now);
    noise.stop(now + 0.4);
  }
};
