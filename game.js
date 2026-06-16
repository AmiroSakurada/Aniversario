/* ================================================
   🎂 JOGO DE ANIVERSÁRIO — GAME.JS
   Pixel Art Engine + História com pixel art + Água em pixel
   ================================================ */

'use strict';

const STATE = {
  soundEnabled: true,
  currentScreen: 'menu',
  mugState: 'empty',
  storyStep: 0,
  audioCtx: null,
};

const C = {
  skin: '#F5C5A3', skinDark: '#E8A882', skinShad: '#D4896A',
  hair: '#1A0A00', hairHigh: '#3D1F00',
  glasses: '#2C1810', glassL: '#A8D4E8',
  shirt: '#7B4FAF', shirtL: '#9B6FCC', shirtD: '#5A3580', stripe: '#FFFFFF',
  blush: '#FFAAB0', lips: '#E87070', eyes: '#3D2010', white: '#FFFFFF',
  mugW: '#F5E6D3', mugB: '#3D2010', mugH: '#C8A882', mugShad: '#A88862',
  mugHot: '#FF7043', mugHotL: '#FF8A65', mugHotT: '#FFF3E0',
  mugCold: '#4ECDC4', mugColdL: '#80DEEA', mugColdT: '#E0F7FA',
  waterHot: '#FF8C00', waterHotL: '#FFB347',
  waterCold: '#45B7D1', waterColdL: '#87CEEB',
  steam: '#E8E8F8', ice: '#B3E5FC',
  sky: '#87CEEB', ground: '#A8D8A8', grass: '#7EC87E', cloud: '#FFFFFF',
};

// ========== PIXEL ART DA PERSONAGEM (original, inalterada) ==========
function drawCharacter(canvas, happy = true, holding = false) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const sx = W / 20, sy = H / 30;
  function px(x, y, color, w = 1, h = 1) {
    if (!color) return;
    ctx.fillStyle = color;
    ctx.fillRect(x * sx, y * sy, w * sx, h * sy);
  }
  // CABELO
  px(3, 3, C.hair, 14, 1);
  px(2, 4, C.hair, 16, 1);
  px(2, 5, C.hair, 2, 18);
  px(16, 5, C.hair, 2, 18);
  // CORPO
  const bodyColors = [C.shirt, C.stripe, C.shirt, C.stripe, C.shirt];
  for (let row = 0; row < 8; row++) {
    px(5, 20 + row, bodyColors[row % bodyColors.length] || C.shirt, 10, 1);
  }
  px(5, 20, C.shirtD, 1, 8);
  px(14, 20, C.shirtD, 1, 8);
  px(3, 20, C.skin, 2, 6);
  px(15, 20, C.skin, 2, 6);
  px(3, 26, C.skinDark, 2, 2);
  px(15, 26, C.skinDark, 2, 2);
  if (holding) {
    px(13, 23, C.skin, 3, 2);
    px(15, 24, C.skinDark, 2, 2);
  }
  px(8, 18, C.skin, 4, 2);
  px(4, 4, C.skin, 12, 14);
  px(4, 11, C.blush, 2, 2);
  px(14, 11, C.blush, 2, 2);
  px(3, 3, C.hair, 14, 3);
  px(4, 4, C.hair, 12, 2);
  px(4, 6, C.hair, 2, 2);
  px(14, 6, C.hair, 2, 2);
  px(5, 5, C.hairHigh, 3, 1);
  px(4, 8, C.glasses, 5, 4);
  px(11, 8, C.glasses, 5, 4);
  px(5, 9, C.glassL, 3, 2);
  px(12, 9, C.glassL, 3, 2);
  px(9, 10, C.glasses, 2, 1);
  px(3, 9, C.glasses, 2, 1);
  px(15, 9, C.glasses, 2, 1);
  px(5, 9, C.white, 1, 1);
  px(12, 9, C.white, 1, 1);
  px(6, 10, C.eyes, 1, 1);
  px(13, 10, C.eyes, 1, 1);
  if (happy) {
    px(5, 10, C.eyes, 1, 1);
    px(7, 10, C.eyes, 1, 1);
    px(12, 10, C.eyes, 1, 1);
    px(14, 10, C.eyes, 1, 1);
  }
  if (happy) {
    px(7, 14, C.lips, 1, 1);
    px(8, 15, C.lips, 1, 1);
    px(9, 15, C.lips, 1, 1);
    px(10, 15, C.lips, 1, 1);
    px(11, 14, C.lips, 1, 1);
    px(8, 14, C.white, 3, 1);
  } else {
    px(7, 14, C.lips, 6, 1);
    px(8, 13, C.lips, 1, 1);
    px(12, 13, C.lips, 1, 1);
  }
  px(9, 12, C.skinShad, 2, 1);
  px(3, 12, '#FFD166', 1, 1);
  px(16, 12, '#FFD166', 1, 1);
}

// ========== PIXEL ART DA CANECA (original, inalterada) ==========
function drawMug(canvas, state = 'empty', animFrame = 0) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const SX = W / 24, SY = H / 26;
  function px(x, y, color, w = 1, h = 1) {
    if (!color) return;
    ctx.fillStyle = color;
    ctx.fillRect(x * SX, y * SY, w * SX, h * SY);
  }
  px(4, 4, C.mugB, 16, 1);
  px(4, 22, C.mugB, 16, 1);
  let bodyColor = C.mugW, bodyLight = C.mugH, bodyDark = C.mugShad;
  if (state === 'hot') { bodyColor = C.mugHot; bodyLight = C.mugHotL; bodyDark = '#BF360C'; }
  else if (state === 'cold') { bodyColor = C.mugCold; bodyLight = C.mugColdL; bodyDark = '#00838F'; }
  px(4, 5, bodyColor, 16, 17);
  px(4, 5, bodyLight, 2, 17);
  px(18, 5, bodyDark, 2, 17);
  px(4, 20, bodyDark, 16, 2);
  px(20, 8, C.mugB, 3, 1);
  px(22, 9, C.mugB, 1, 6);
  px(20, 15, C.mugB, 3, 1);
  px(20, 9, bodyColor, 2, 6);
  if (state === 'hot') {
    px(5, 5, C.waterHot, 14, 4);
    px(5, 5, C.waterHotL, 14, 1);
    if ((animFrame % 20) < 10) { px(8, 1, C.steam, 2, 1); px(13, 0, C.steam, 2, 1); }
  } else if (state === 'cold') {
    px(5, 5, C.waterCold, 14, 4);
    px(5, 5, C.waterColdL, 14, 1);
    px(7, 6, C.ice, 2, 2);
    px(12, 7, C.ice, 2, 2);
    px(16, 6, C.ice, 1, 2);
  }
  // coração
  ctx.fillStyle = '#FFB7C5';
  ctx.beginPath();
  ctx.moveTo(10 * SX, 13 * SY);
  ctx.bezierCurveTo(10 * SX - 5 * SX, (13 - 3) * SY, 10 * SX, (13 - 7) * SY, 10 * SX, (13 - 2) * SY);
  ctx.bezierCurveTo(10 * SX, (13 - 7) * SY, 10 * SX + 5 * SX, (13 - 3) * SY, 10 * SX, 13 * SY);
  ctx.fill();
}

// ========== NOVAS FUNÇÕES: PIXEL ART PARA OS CENÁRIOS DA HISTÓRIA ==========
function drawStoryScene(step) {
  const canvas = document.getElementById('storyCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = 400;
  const h = canvas.height = 200;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, w, h);

  // Fundo base escuro para todas as cenas
  ctx.fillStyle = '#1a0a2e';
  ctx.fillRect(0, 0, w, h);

  // Cena 0: Noite estrelada em Taperoá
  if (step === 0) {
    // céu estrelado
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = `rgba(255,240,150,${Math.random() * 0.7})`;
      ctx.fillRect(10 + Math.random() * (w - 20), 10 + Math.random() * (h - 40), 2, 2);
    }
    // lua
    ctx.fillStyle = '#FFF7C4';
    ctx.beginPath();
    ctx.arc(320, 50, 20, 0, Math.PI * 2);
    ctx.fill();
    // chão
    ctx.fillStyle = '#2E5A2E';
    ctx.fillRect(0, h - 40, w, 40);
    // casinhas pixel
    ctx.fillStyle = '#5D3A1A';
    ctx.fillRect(40, h - 70, 30, 30);
    ctx.fillStyle = '#B87C4F';
    ctx.fillRect(45, h - 80, 20, 10);
    ctx.fillStyle = '#FFD966';
    ctx.fillRect(52, h - 78, 6, 8);
  }
  // Cena 1: Presente secreto
  else if (step === 1) {
    ctx.fillStyle = '#4B2E2E';
    ctx.fillRect(0, h - 50, w, 50);
    // caixa de presente
    ctx.fillStyle = '#FF6B9D';
    ctx.fillRect(w / 2 - 30, h - 90, 60, 40);
    ctx.fillStyle = '#FFD166';
    ctx.fillRect(w / 2 - 5, h - 90, 10, 40);
    ctx.fillRect(w / 2 - 30, h - 70, 60, 10);
    // laço
    ctx.fillStyle = '#FF9BB5';
    ctx.beginPath();
    ctx.ellipse(w / 2 - 15, h - 95, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(w / 2 + 15, h - 95, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Cena 2: Caneca mágica
  else if (step === 2) {
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, w, h - 50);
    ctx.fillStyle = '#A8D8A8';
    ctx.fillRect(0, h - 50, w, 50);
    // caneca
    ctx.fillStyle = '#F5E6D3';
    ctx.fillRect(w / 2 - 20, h - 90, 40, 45);
    ctx.fillStyle = '#3D2010';
    ctx.fillRect(w / 2 + 20, h - 85, 8, 30);
    ctx.fillStyle = '#FF8C42';
    ctx.fillRect(w / 2 - 15, h - 85, 30, 8);
    // brilho mágico
    ctx.fillStyle = '#FFD166';
    for (let i = 0; i < 12; i++) {
      ctx.fillRect(w / 2 - 25 + Math.random() * 50, h - 100 + Math.random() * 30, 2, 2);
    }
  }
  // Cena 3: Nutricionista
  else if (step === 3) {
    ctx.fillStyle = '#A8EDD8';
    ctx.fillRect(0, 0, w, h);
    // mesa com alimentos
    ctx.fillStyle = '#C2A27F';
    ctx.fillRect(0, h - 40, w, 40);
    // maçã
    ctx.fillStyle = '#FF5E5E';
    ctx.beginPath();
    ctx.arc(80, h - 55, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5C9E5C';
    ctx.fillRect(77, h - 70, 6, 8);
    // cenoura
    ctx.fillStyle = '#FFA559';
    ctx.fillRect(250, h - 65, 15, 30);
    ctx.fillStyle = '#7CB518';
    ctx.fillRect(254, h - 68, 8, 8);
    // folha
    ctx.fillStyle = '#5C9E5C';
    ctx.fillRect(252, h - 75, 12, 12);
  }
  // Cena 4: Bolo e festa
  else if (step === 4) {
    ctx.fillStyle = '#FFC0CB';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = `hsl(${Math.random() * 360},80%,70%)`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    // bolo
    ctx.fillStyle = '#D4A373';
    ctx.fillRect(w / 2 - 35, h - 70, 70, 35);
    ctx.fillStyle = '#F4A261';
    ctx.fillRect(w / 2 - 30, h - 80, 60, 15);
    ctx.fillStyle = '#E9C46A';
    ctx.fillRect(w / 2 - 25, h - 90, 50, 15);
    // velas
    ctx.fillStyle = '#FFD166';
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(w / 2 - 20 + i * 10, h - 105, 4, 20);
      ctx.fillStyle = '#FF6B6B';
      ctx.beginPath();
      ctx.arc(w / 2 - 18 + i * 10, h - 108, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFD166';
    }
    // balões
    ctx.fillStyle = '#FF9BB5';
    ctx.beginPath();
    ctx.ellipse(60, 40, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#C9AEFF';
    ctx.beginPath();
    ctx.ellipse(340, 50, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ========== ANIMAÇÃO DE ÁGUA MELHORADA (PIXEL ART) ==========
function animatePixelWater(type, mugElement) {
  const rect = mugElement.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const topY = rect.top - 20;
  const dropCount = 16;
  const splashCount = 12;
  const isHot = (type === 'hot');
  const dropColor = isHot ? '#FF8C42' : '#4ECDC4';
  const splashColor = isHot ? '#FFB347' : '#A8E6FF';

  for (let i = 0; i < dropCount; i++) {
    setTimeout(() => {
      const drop = document.createElement('div');
      drop.className = 'water-drop';
      if (isHot) drop.classList.add('hot');
      drop.style.backgroundColor = dropColor;
      drop.style.left = (centerX - 3 + (Math.random() - 0.5) * 12) + 'px';
      drop.style.top = topY + 'px';
      drop.style.width = '5px';
      drop.style.height = '5px';
      drop.style.position = 'fixed';
      drop.style.borderRadius = '1px';
      drop.style.zIndex = '100';
      document.body.appendChild(drop);
      drop.animate([
        { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${60 + Math.random() * 40}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
      ], { duration: 500, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' });
      setTimeout(() => drop.remove(), 550);
    }, i * 30);
  }

  for (let i = 0; i < splashCount; i++) {
    setTimeout(() => {
      const splash = document.createElement('div');
      splash.className = 'water-splash';
      splash.style.backgroundColor = splashColor;
      splash.style.left = (centerX - 2 + (Math.random() - 0.5) * 20) + 'px';
      splash.style.top = (rect.top + rect.height / 2) + 'px';
      splash.style.width = '4px';
      splash.style.height = '4px';
      splash.style.position = 'fixed';
      splash.style.borderRadius = '1px';
      splash.style.zIndex = '100';
      document.body.appendChild(splash);
      splash.animate([
        { transform: 'translateY(0px) scale(1)', opacity: 0.9 },
        { transform: `translateY(-${30 + Math.random() * 30}px) scale(0.5)`, opacity: 0 }
      ], { duration: 400, easing: 'ease-out' });
      setTimeout(() => splash.remove(), 450);
    }, i * 50 + 200);
  }
}

// ========== ÁUDIO (com suporte mobile) ==========
function getAudioCtx() {
  if (!STATE.audioCtx) {
    try { STATE.audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { }
  }
  return STATE.audioCtx;
}
function playBeep(freq = 440, dur = 0.1, type = 'sine', vol = 0.3) {
  if (!STATE.soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + dur);
}
function playSfxClick() { playBeep(880, 0.08, 'square', 0.15); setTimeout(() => playBeep(1100, 0.06, 'square', 0.1), 60); }
function playSfxWater(hot = true) {
  if (!STATE.soundEnabled) return;
  const el = document.getElementById('sfxWater');
  if (el) { el.currentTime = 0; el.play().catch(() => { }); }
  const freq = hot ? 300 : 800;
  for (let i = 0; i < 6; i++) setTimeout(() => playBeep(freq + i * 30, 0.15, 'sine', 0.18), i * 80);
}
function playSfxReveal() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playBeep(f, 0.15, 'sine', 0.25), i * 120)); }
function playSfxCelebrate() { [784, 880, 1047, 1175, 1319].forEach((f, i) => setTimeout(() => playBeep(f, 0.2, 'sine', 0.3), i * 100)); }
function startBGMusic() {
  if (!STATE.soundEnabled) return;
  const el = document.getElementById('bgMusic');
  if (el) { el.volume = 0.35; el.play().catch(() => { }); }
}
function stopBGMusic() { const el = document.getElementById('bgMusic'); if (el) el.pause(); }

// ========== CONFETE ==========
function spawnConfetti(count = 30) {
  const colors = ['#FF9BB5', '#C9AEFF', '#FFD166', '#A8EDD8', '#87CEEB', '#FF6BAE'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}vw;
      top: -10px;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${1.5 + Math.random() * 2}s;
      animation-delay: ${Math.random() * 0.5}s;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3500);
  }
}

// ========== TOAST ==========
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ========== NAVEGAÇÃO ==========
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  STATE.currentScreen = id;
}

// ========== MENU ==========
function initMenu() {
  drawCharacter(document.getElementById('menuCharCanvas'), true, false);
  document.getElementById('btn-start').onclick = () => {
    playSfxClick();
    getAudioCtx();
    startBGMusic();
    initStory();
    showScreen('intro');
  };
  document.getElementById('btn-sound').onclick = () => {
    STATE.soundEnabled = !STATE.soundEnabled;
    document.getElementById('sound-label').textContent = STATE.soundEnabled ? '🔊 Som: Ligado' : '🔇 Som: Desligado';
    if (STATE.soundEnabled) startBGMusic(); else stopBGMusic();
    playSfxClick();
  };
}

// ========== HISTÓRIA (COM PIXEL ART NOS CENÁRIOS) ==========
const STORY = [
  { speaker: 'Narrador', text: 'Era uma noite estrelada em Taperoá... sua irmã mais especial fazia aniversário. 🌟' },
  { speaker: 'Narrador', text: 'O irmão preparou um presente secreto: uma canequinha mágica cheia de amor! 💖' },
  { speaker: 'Irmão', text: 'Essa caneca é especial: muda com a temperatura e revela mensagens só pra você! 😊' },
  { speaker: 'Narrador', text: 'Para a melhor nutricionista do mundo, que cuida da saúde de todos — hoje é o DIA DELA! 🎉' },
  { speaker: 'Narrador', text: 'Escolha a temperatura da água e descubra o recado da canequinha mágica! ☕❄️' }
];

function initStory() {
  STATE.storyStep = 0;
  document.getElementById('storyTotal').textContent = STORY.length;
  renderStory();
}
function renderStory() {
  const step = STORY[STATE.storyStep];
  drawStoryScene(STATE.storyStep);
  document.getElementById('storySpeaker').textContent = step.speaker;
  document.getElementById('storyText').textContent = step.text;
  document.getElementById('storyStep').textContent = STATE.storyStep + 1;
  const btn = document.getElementById('btn-story-next');
  btn.textContent = STATE.storyStep < STORY.length - 1 ? '▶ Continuar' : '🎮 Jogar!';
}
document.getElementById('btn-story-next').onclick = () => {
  playSfxClick();
  STATE.storyStep++;
  if (STATE.storyStep >= STORY.length) {
    initGame();
    showScreen('game');
  } else {
    renderStory();
  }
};

// ========== JOGO ==========
let mugAnimId = null;
let mugFrame = 0;
let hotMsgIdx = 0, coldMsgIdx = 0;
const HOT_MESSAGES = [
  "🔥 Obrigada por ser essa irmã incrível! Você aquece meu coração todos os dias. Te amo muito! ❤️",
  "☕ Seu amor é como um café quentinho: essencial e cheio de energia. Feliz aniversário, mana! 🎂",
  "🌟 Você é a chama que ilumina nossa família. Que sua vida seja sempre radiante como essa canequinha! 💖"
];
const COLD_MESSAGES = [
  "❄️ Para a MELHOR NUTRICIONISTA do mundo! Seu cuidado com a saúde é refrescante e poderoso. Te admiro! 🥗",
  "💙 Você traz leveza e equilíbrio pra todos ao redor. Sorte imensa ter você como irmã! 🌊",
  "🌸 Sua calma e sabedoria são raras. Continue espalhando amor e saúde. Feliz vida, maninha! 😊"
];

function startMugAnimation() {
  if (mugAnimId) cancelAnimationFrame(mugAnimId);
  const canvas = document.getElementById('mugCanvas');
  function animate() {
    mugFrame++;
    drawMug(canvas, STATE.mugState, mugFrame);
    mugAnimId = requestAnimationFrame(animate);
  }
  animate();
}

function initGame() {
  STATE.mugState = 'empty';
  mugFrame = 0;
  drawCharacter(document.getElementById('gameCharCanvas'), true, false);
  startMugAnimation();
  document.getElementById('mugMessage').textContent = '';
  document.getElementById('mugMessage').classList.remove('visible');
  document.getElementById('charBubble').style.display = 'none';
  document.getElementById('mugLabel').textContent = 'A canequinha especial ☕';
  document.getElementById('btn-hot').disabled = false;
  document.getElementById('btn-cold').disabled = false;
  document.getElementById('btn-reset').style.display = 'none';
}

window.pourWater = function (type) {
  if (STATE.mugState !== 'empty') return;
  playSfxClick();
  playSfxWater(type === 'hot');

  // animação de água pixelada
  const mugCanvas = document.getElementById('mugCanvas');
  animatePixelWater(type, mugCanvas);

  drawCharacter(document.getElementById('gameCharCanvas'), true, true);

  setTimeout(() => {
    STATE.mugState = type;
    setTimeout(() => {
      playSfxReveal();
      spawnConfetti(20);
      const msg = type === 'hot' ? HOT_MESSAGES[hotMsgIdx++ % HOT_MESSAGES.length] : COLD_MESSAGES[coldMsgIdx++ % COLD_MESSAGES.length];
      const msgEl = document.getElementById('mugMessage');
      msgEl.textContent = msg;
      msgEl.classList.add('visible');
      document.getElementById('mugLabel').textContent = type === 'hot' ? '🔥 Mensagem quente revelada!' : '❄️ Mensagem gelada revelada!';
      const bubble = document.getElementById('charBubble');
      bubble.textContent = type === 'hot' ? '🥹 Que lindo!' : '😄 Uhuuu!';
      bubble.style.display = 'block';
      drawCharacter(document.getElementById('gameCharCanvas'), true, false);
      document.getElementById('btn-hot').disabled = true;
      document.getElementById('btn-cold').disabled = true;
      document.getElementById('btn-reset').style.display = 'block';
      if (hotMsgIdx > 0 && coldMsgIdx > 0) {
        setTimeout(() => {
          playSfxCelebrate();
          initFinal();
          showScreen('final');
        }, 3500);
      }
    }, 400);
  }, 800);
};

window.resetMug = function () {
  playSfxClick();
  STATE.mugState = 'empty';
  drawCharacter(document.getElementById('gameCharCanvas'), true, false);
  document.getElementById('mugMessage').textContent = '';
  document.getElementById('mugMessage').classList.remove('visible');
  document.getElementById('charBubble').style.display = 'none';
  document.getElementById('mugLabel').textContent = 'A canequinha especial ☕';
  document.getElementById('btn-hot').disabled = false;
  document.getElementById('btn-cold').disabled = false;
  document.getElementById('btn-reset').style.display = 'none';
};

window.goToMenu = function () {
  playSfxClick();
  if (mugAnimId) cancelAnimationFrame(mugAnimId);
  hotMsgIdx = 0;
  coldMsgIdx = 0;
  showScreen('menu');
};

// ========== FINAL ==========
function initFinal() {
  drawCharacter(document.getElementById('finalCharCanvas'), true, false);
  const fs = document.getElementById('fireworks');
  fs.innerHTML = ['🎆', '🎇', '✨', '🎉', '🎊', '💖', '🌟'].map((e, i) => `<span style="--d:${i * 0.2}s">${e}</span>`).join('');
  spawnConfetti(50);
  playSfxCelebrate();
  setTimeout(() => spawnConfetti(30), 1000);
}
window.restartGame = function () {
  playSfxClick();
  hotMsgIdx = 0;
  coldMsgIdx = 0;
  if (mugAnimId) cancelAnimationFrame(mugAnimId);
  initMenu();
  showScreen('menu');
};

// ========== BOOT ==========
window.addEventListener('DOMContentLoaded', () => {
  initMenu();
  document.addEventListener('click', () => { getAudioCtx(); }, { once: true });
  // redesenhar história se necessário
  window.addEventListener('resize', () => {
    if (STATE.currentScreen === 'intro' && document.getElementById('storyCanvas')) {
      drawStoryScene(STATE.storyStep);
    }
  });
});