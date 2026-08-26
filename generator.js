const FONT = {
  'A':[14,17,31,17,17],'B':[30,17,30,17,30],'C':[14,17,16,17,14],'D':[30,17,17,17,30],'E':[31,16,30,16,31],
  'F':[31,16,30,16,16],'G':[14,17,19,17,14],'H':[17,17,31,17,17],'I':[14,4,4,4,14],'J':[7,2,2,18,12],
  'K':[17,18,28,18,17],'L':[16,16,16,16,31],'M':[17,27,21,17,17],'N':[17,25,21,19,17],'O':[14,17,17,17,14],
  'P':[30,17,30,16,16],'Q':[14,17,17,18,13],'R':[30,17,30,18,17],'S':[15,16,14,1,30],'T':[31,4,4,4,4],
  'U':[17,17,17,17,14],'V':[17,17,17,10,4],'W':[17,17,21,27,17],'X':[17,10,4,10,17],'Y':[17,10,4,4,4],'Z':[31,2,4,8,31],
  'А':[14,17,31,17,17],'Б':[30,16,30,17,30],'В':[30,17,30,17,30],'Г':[31,16,16,16,16],'Д':[7,9,9,9,31],
  'Е':[31,16,30,16,31],'Ё':[21,0,31,16,31],'Ж':[21,21,14,21,21],'З':[30,1,14,1,30],'И':[17,19,21,25,17],
  'Й':[17,21,23,25,17],'К':[17,18,28,18,17],'Л':[7,9,9,9,9],'М':[17,27,21,17,17],'Н':[17,17,31,17,17],
  'О':[14,17,17,17,14],'П':[31,17,17,17,17],'Р':[30,17,30,16,16],'С':[14,16,16,16,14],'Т':[31,4,4,4,4],
  'У':[17,17,9,2,4],'Ф':[14,21,31,21,14],'Х':[17,10,4,10,17],'Ц':[17,17,17,31,1],'Ч':[17,17,15,1,1],
  'Ш':[17,17,17,17,31],'Щ':[17,17,17,31,1],'Ъ':[24,8,28,9,22],'Ы':[17,17,29,19,29],'Ь':[16,16,30,17,30],
  'Э':[14,1,15,1,14],'Ю':[18,19,29,19,18],'Я':[15,17,15,18,17],
  '0':[14,17,17,17,14],'1':[4,12,4,4,14],'2':[14,1,14,16,31],'3':[31,2,14,1,30],'4':[17,17,31,1,1],
  '5':[31,16,30,1,30],'6':[14,16,30,17,14],'7':[31,1,2,4,4],'8':[14,17,14,17,14],'9':[14,17,15,1,14],
  ' ':[0,0,0,0,0],'!':[4,4,4,0,4],'.':[0,0,0,0,4],':':[0,4,0,4,0],'-':[0,0,31,0,0],'_':[0,0,0,0,31]
};

const ORIGINAL_PRESETS = [
  // АДМИН (Строгие, официальные)
  { n: 'Kyoto Red', c1: '#b81d24', c2: '#0f0f14', t: '#ffffff', gt: 2, tag: 'админ' },
  { n: 'Shadow Ops', c1: '#1c1c24', c2: '#050508', t: '#a0a0ab', gt: 2, tag: 'админ' },
  { n: 'Buro Gray', c1: '#1e293b', c2: '#0f172a', t: '#f8fafc', gt: 2, tag: 'админ' },
  { n: 'Chief Exec', c1: '#111827', cm: '#374151', c2: '#030712', t: '#ffffff', gt: 3, tag: 'админ' },
  { n: 'Security', c1: '#0f172a', c2: '#1e1b4b', t: '#38bdf8', gt: 2, tag: 'админ' },
  { n: 'Gendarme', c1: '#1a365d', c2: '#0a192f', t: '#ffffff', gt: 2, tag: 'админ' },

  // ТОКИО (Атмосфера Dark RP, неоновый Киото, традиционные цвета)
  { n: 'Gold Dust', c1: '#8a7355', c2: '#0c0c0f', t: '#ffffff', gt: 2, tag: 'токио' },
  { n: 'Imperial', c1: '#631c1f', cm: '#a82c35', c2: '#1f0507', t: '#ffffff', gt: 3, tag: 'токио' },
  { n: 'Sakura Night', c1: '#2d1226', c2: '#0f050d', t: '#fda4af', gt: 2, tag: 'токио' },
  { n: 'Shogun', c1: '#7c2d12', cm: '#ff6b35', c2: '#1c0a00', t: '#ffffff', gt: 3, tag: 'токио' },
  { n: 'Sumo Slate', c1: '#2e2e38', c2: '#121216', t: '#e4e4e7', gt: 2, tag: 'токио' },
  { n: 'Yakuza Blue', c1: '#063970', cm: '#154c79', c2: '#000c1a', t: '#ffffff', gt: 3, tag: 'токио' },

  // ГЕЙМИНГ (Сочные игровые расцветки)
  { n: 'Ruby Glow', c1: '#e11d48', c2: '#4c0519', t: '#ffffff', gt: 2, tag: 'гейминг' },
  { n: 'Deep Ocean', c1: '#0ea5e9', c2: '#0c4a6e', t: '#ffffff', gt: 2, tag: 'гейминг' },
  { n: 'Toxic Waste', c1: '#22c55e', c2: '#14532d', t: '#ffffff', gt: 2, tag: 'гейминг' },
  { n: 'Amber Flame', c1: '#f59e0b', c2: '#451a03', t: '#ffffff', gt: 2, tag: 'гейминг' },
  { n: 'Amethyst', c1: '#a855f7', c2: '#4c1d95', t: '#ffffff', gt: 2, tag: 'гейминг' },
  { n: 'Bloodlust', c1: '#991b1b', c2: '#450a0a', t: '#fca5a5', gt: 2, tag: 'гейминг' },
  { n: 'Electric', c1: '#06b6d4', c2: '#0891b2', t: '#000000', gt: 2, tag: 'гейминг' },

  // ЭЛИТА (Премиум, VIP, Донат)
  { n: 'Platina Premium', c1: '#e2e8f0', c2: '#475569', t: '#0f172a', gt: 2, tag: 'элита' },
  { n: 'Rich Gold', c1: '#fcd34d', c2: '#78350f', t: '#ffffff', gt: 2, tag: 'элита' },
  { n: 'Pharaoh', c1: '#1e1b4b', cm: '#fbbf24', c2: '#311005', t: '#ffffff', gt: 3, tag: 'элита' },
  { n: 'Glacier Ice', c1: '#e0f2fe', c2: '#0369a1', t: '#0f172a', gt: 2, tag: 'элита' },
  { n: 'Void Overlord', c1: '#0c0a0f', cm: '#3b0764', c2: '#030005', t: '#e9d5ff', gt: 3, tag: 'элита' },
  { n: 'Nether King', c1: '#450a0a', cm: '#dc2626', c2: '#000000', t: '#fecaca', gt: 3, tag: 'элита' },

  // ГРАДИЕНТ (Многоцветные сложные переходы)
  { n: 'Cyberpunk 2077', c1: '#ff0055', cm: '#00ffcc', c2: '#330066', t: '#ffffff', gt: 3, tag: 'градиент' },
  { n: 'Magma Flow', c1: '#ff4500', cm: '#ffcc00', c2: '#3d0000', t: '#ffffff', gt: 3, tag: 'градиент' },
  { n: 'Aurora Borealis', c1: '#00ff87', cm: '#60efff', c2: '#0061ff', t: '#ffffff', gt: 3, tag: 'градиент' },
  { n: 'Synthwave Sky', c1: '#f107a3', cm: '#7b2ff7', c2: '#0b162c', t: '#ffffff', gt: 3, tag: 'градиент' },
  { n: 'Hyperdrive', c1: '#00f2ff', cm: '#0070ff', c2: '#7000ff', t: '#ffffff', gt: 3, tag: 'градиент' },
  { n: 'Chroma Core', c1: '#ff0000', cm: '#00ff00', cm2: '#0000ff', c2: '#ffff00', t: '#ffffff', gt: 4, tag: 'градиент' },
  { n: 'Sunset Boulevard', c1: '#ff5e62', cm: '#ff9966', c2: '#7f00ff', t: '#ffffff', gt: 3, tag: 'градиент' }
];

let state = {
  text: 'АДМИН', gradType: 2,
  c1: '#b81d24', cMid: '#4a1417', cMid2: '#1f1f2e', c2: '#0f0f14',
  ct: '#ffffff', cs: '#000000',
  padH: 4, padV: 2, dir: 'H', shadow: true, corner: 'round',
  activeTagFilter: 'all'
};

function readPresets() {
  try {
    const value = JSON.parse(localStorage.getItem('rank_presets') || '[]');
    return Array.isArray(value) ? value : [];
  } catch (error) {
    localStorage.removeItem('rank_presets');
    return [];
  }
}

function writePresets(presets) {
  try {
    localStorage.setItem('rank_presets', JSON.stringify(presets));
    return true;
  } catch (error) {
    alert((TRANSLATIONS[window.currentLanguage] || TRANSLATIONS.ru).savedError);
    return false;
  }
}

function init() {
  renderPresets();
  renderCustomPresets();

  setupInputSync('clr1', 'hexInp1', 'c1');
  setupInputSync('clrMid', 'hexInpMid', 'cMid');
  setupInputSync('clrMid2', 'hexInpMid2', 'cMid2');
  setupInputSync('clr2', 'hexInp2', 'c2');
  setupInputSync('clrT', 'hexInpT', 'ct');
  document.getElementById('inpText').oninput = e => { state.text = e.target.value.toUpperCase(); update(); };
  document.getElementById('padH').oninput = e => { state.padH = parseInt(e.target.value); update(); };
  document.getElementById('padV').oninput = e => { state.padV = parseInt(e.target.value); update(); };

  setGradType(state.gradType);
  update();
}

function renderPresets() {
  const area = document.getElementById('presetsArea');
  if (!area) return;
  area.innerHTML = '';
  
  ORIGINAL_PRESETS.forEach(p => {
    if (state.activeTagFilter !== 'all' && p.tag !== state.activeTagFilter) return;
    area.appendChild(createPresetCard(p, false));
  });
}

function filterPresets(tag, btn) {
  state.activeTagFilter = tag;
  btn.parentNode.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPresets();
}

function createPresetCard(p, isCustom = false, index = 0) {
  const d = document.createElement('div');
  d.className = 'preset-card';
  
  if(p.gt === 2) d.style.background = `linear-gradient(135deg, ${p.c1}, ${p.c2})`;
  else if(p.gt === 3) d.style.background = `linear-gradient(135deg, ${p.c1}, ${p.cm}, ${p.c2})`;
  else d.style.background = `linear-gradient(135deg, ${p.c1}, ${p.cm}, ${p.cm2}, ${p.c2})`;

  const name = document.createElement('span');
  name.className = 'p-name'; name.style.color = p.t; name.textContent = p.n;
  d.appendChild(name);
  if(!isCustom && p.tag) {
    const tag = document.createElement('span');
    tag.className = 'p-tag'; tag.style.color = p.t; tag.textContent = tagLabel(p.tag);
    d.appendChild(tag);
  }
  if(isCustom) {
    const del = document.createElement('button'); del.className = 'btn-del'; del.type = 'button'; del.textContent = 'X';
    del.setAttribute('aria-label', `Delete ${p.n}`); del.onclick = event => deletePreset(index, event); d.appendChild(del);
  }

  d.onclick = () => {
    state.c1 = p.c1; state.c2 = p.c2; state.ct = p.t;
    if(p.cm) state.cMid = p.cm;
    if(p.cm2) state.cMid2 = p.cm2;
    setGradType(p.gt);
    syncPickersFromState();
    update();
  };
  return d;
}

function tagLabel(tag) {
  if (window.currentLanguage !== 'en') return tag;
  return { 'админ': 'ADMIN', 'токио': 'TOKYO', 'гейминг': 'GAMING', 'элита': 'ELITE', 'градиент': 'GRADIENT' }[tag] || tag;
}

function setupInputSync(pickerId, textId, stateKey) {
  const picker = document.getElementById(pickerId);
  const txt = document.getElementById(textId);
  picker.oninput = e => { txt.value = e.target.value.toUpperCase(); state[stateKey] = e.target.value; update(); };
  txt.oninput = e => {
    let val = e.target.value;
    if (/^#[0-9a-f]{6}$/i.test(val)) { picker.value = val; state[stateKey] = val.toLowerCase(); update(); }
  };
}

function syncPickersFromState() {
  document.getElementById('clr1').value = state.c1; document.getElementById('hexInp1').value = state.c1.toUpperCase();
  document.getElementById('clrMid').value = state.cMid; document.getElementById('hexInpMid').value = state.cMid.toUpperCase();
  document.getElementById('clrMid2').value = state.cMid2; document.getElementById('hexInpMid2').value = state.cMid2.toUpperCase();
  document.getElementById('clr2').value = state.c2; document.getElementById('hexInp2').value = state.c2.toUpperCase();
  document.getElementById('clrT').value = state.ct; document.getElementById('hexInpT').value = state.ct.toUpperCase();
}

function setGradType(type) {
  state.gradType = type;
  document.getElementById('cBlockMid1').style.display = (type >= 3) ? 'flex' : 'none';
  document.getElementById('cBlockMid2').style.display = (type === 4) ? 'flex' : 'none';
  document.getElementById('gradType2').classList.toggle('active', type === 2);
  document.getElementById('gradType3').classList.toggle('active', type === 3);
  document.getElementById('gradType4').classList.toggle('active', type === 4);
  update();
}

function setDir(d, btn) {
  state.dir = d;
  btn.parentNode.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  update();
}

function setShadow(v, btn) { btn.parentNode.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); state.shadow = v; update(); }
function setCorner(v, btn) {
  btn.parentNode.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.corner = v;
  update();
}
function hexToRgb(hex) { return [parseInt(hex.slice(1,3), 16) || 0, parseInt(hex.slice(3,5), 16) || 0, parseInt(hex.slice(5,7), 16) || 0]; }

function getGradientColor(t) {
  const r1 = hexToRgb(state.c1), r2 = hexToRgb(state.c2);
  if (state.gradType === 2) {
    return [r1[0]+(r2[0]-r1[0])*t, r1[1]+(r2[1]-r1[1])*t, r1[2]+(r2[2]-r1[2])*t];
  } else if (state.gradType === 3) {
    const rm = hexToRgb(state.cMid);
    if(t < 0.5) {
      const nt = t * 2; return [r1[0]+(rm[0]-r1[0])*nt, r1[1]+(rm[1]-r1[1])*nt, r1[2]+(rm[2]-r1[2])*nt];
    } else {
      const nt = (t - 0.5) * 2; return [rm[0]+(r2[0]-rm[0])*nt, rm[1]+(r2[1]-rm[1])*nt, rm[2]+(r2[2]-rm[2])*nt];
    }
  } else {
    const rm1 = hexToRgb(state.cMid), rm2 = hexToRgb(state.cMid2);
    if(t < 0.33) {
      const nt = t / 0.33; return [r1[0]+(rm1[0]-r1[0])*nt, r1[1]+(rm1[1]-r1[1])*nt, r1[2]+(rm1[2]-r1[2])*nt];
    } else if(t < 0.66) {
      const nt = (t - 0.33) / 0.33; return [rm1[0]+(rm2[0]-rm1[0])*nt, rm1[1]+(rm2[1]-rm1[1])*nt, rm1[2]+(rm2[2]-rm1[2])*nt];
    } else {
      const nt = (t - 0.66) / 0.34; return [rm2[0]+(r2[0]-rm2[0])*nt, rm2[1]+(r2[1]-rm2[1])*nt, rm2[2]+(r2[2]-rm2[2])*nt];
    }
  }
}

function draw() {
  const canvas = document.getElementById('mainCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const renderScale = 8;
  const text = state.text.trim();
  let textW = 0;
  for (const char of text) textW += 6;
  if (textW > 0) textW -= 1;
  const W = textW + state.padH * 2;
  const H = 5 + state.padV * 2;
  canvas.width = W * renderScale;
  canvas.height = H * renderScale;
  const previewWidth = Math.min(560, Math.max(320, W * 14));
  const previewHeight = window.innerWidth <= 560 ? Math.max(70, H * 8) : Math.max(90, H * 14);
  canvas.style.setProperty('width', `${previewWidth}px`, 'important');
  canvas.style.setProperty('height', `${previewHeight}px`, 'important');
  const canvasContainer = document.querySelector('.canvas-container');
  if (canvasContainer) canvasContainer.style.height = `${Math.max(window.innerWidth <= 560 ? 115 : 190, previewHeight + 40)}px`;
  ctx.setTransform(renderScale, 0, 0, renderScale, 0, 0);
  ctx.imageSmoothingEnabled = false;

  const gradient = state.dir === 'H'
    ? ctx.createLinearGradient(0, 0, W, 0)
    : ctx.createLinearGradient(0, 0, 0, H);
  const stops = state.gradType === 2
    ? [[0, state.c1], [1, state.c2]]
    : state.gradType === 3
      ? [[0, state.c1], [.5, state.cMid], [1, state.c2]]
      : [[0, state.c1], [.33, state.cMid], [.66, state.cMid2], [1, state.c2]];
  stops.forEach(([position, color]) => gradient.addColorStop(position, color));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
  if (state.corner === 'round') {
    ctx.clearRect(0, 0, 1, 1);
    ctx.clearRect(W - 1, 0, 1, 1);
    ctx.clearRect(0, H - 1, 1, 1);
    ctx.clearRect(W - 1, H - 1, 1, 1);
  }

  const textColor = hexToRgb(state.ct);
  const shadowColor = hexToRgb(state.cs);
  let cursorX = state.padH;
  const glyphY = Math.floor((H - 5) / 2);
  for (let charIndex = 0; charIndex < text.length; charIndex++) {
    const char = text[charIndex];
    const glyph = FONT[char] || FONT[' '];
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        if ((glyph[row] >> (4 - col)) & 1) {
          const px = cursorX + col;
          const py = glyphY + row;
          if (state.shadow && px + 1 < W && py + 1 < H) {
            ctx.fillStyle = `rgba(${shadowColor[0]},${shadowColor[1]},${shadowColor[2]},.7)`;
            ctx.fillRect(px + 1, py + 1, 1, 1);
          }
          ctx.fillStyle = `rgb(${textColor[0]},${textColor[1]},${textColor[2]})`;
          ctx.fillRect(px, py, 1, 1);
        }
      }
    }
    cursorX += 6;
  }

  document.getElementById('resInfo').innerText = `Размер: ${W}x${H} px`;
  const topRes = document.getElementById('resTop');
  if (topRes) topRes.innerText = `${W}×${H} native`;
  document.getElementById('vPadH').innerText = state.padH;
  document.getElementById('vPadV').innerText = state.padV;

  scalePreview(canvas, 'zoom4x', 4);
  scalePreview(canvas, 'zoom8x', 8);
}

function saveCurrentPreset() {
  const language = TRANSLATIONS[window.currentLanguage] || TRANSLATIONS.ru;
  let name = prompt(language.promptName, language.defaultPreset);
  if(!name || !name.trim()) return;
  let custom = readPresets();
  custom.push({ n: name.trim().slice(0, 40), gt: state.gradType, c1: state.c1, cm: state.cMid, cm2: state.cMid2, c2: state.c2, t: state.ct });
  if (writePresets(custom)) renderCustomPresets();
}

function renderCustomPresets() {
  const area = document.getElementById('customPresetsArea');
  if (!area) return;
  area.innerHTML = '';
  let custom = readPresets();
  custom.forEach((p, idx) => { area.appendChild(createPresetCard(p, true, idx)); });
}

function deletePreset(idx, event) {
  event.stopPropagation();
  let custom = readPresets();
  custom.splice(idx, 1);
  if (writePresets(custom)) renderCustomPresets();
}

function scalePreview(src, targetId, scale) {
  const t = document.getElementById(targetId); if (!t) return;
  t.width = src.width * scale; t.height = src.height * scale;
  const ctx = t.getContext('2d'); ctx.imageSmoothingEnabled = false; ctx.drawImage(src, 0, 0, t.width, t.height);
}

function update() { draw(); }
function download() {
  const link = document.createElement('a'); link.download = `rank_${safeFileName(state.text)}.png`;
  link.href = document.getElementById('mainCanvas').toDataURL(); link.click();
}
function downloadLarge() {
  const src = document.getElementById('mainCanvas'); const temp = document.createElement('canvas'); const scale = 16;
  temp.width = src.width * scale; temp.height = src.height * scale;
  const ctx = temp.getContext('2d'); ctx.imageSmoothingEnabled = false; ctx.drawImage(src, 0, 0, temp.width, temp.height);
  const link = document.createElement('a'); link.download = `rank_${safeFileName(state.text)}_x16.png`;
  link.href = temp.toDataURL(); link.click();
}

function safeFileName(value) { return (value || 'rank').toLowerCase().replace(/[^a-z0-9а-яё_-]+/gi, '_').replace(/^_+|_+$/g, '') || 'rank'; }

function openConfig() {
  document.getElementById('configBackdrop').classList.add('open');
  document.getElementById('configBackdrop').querySelector('.config-close').focus();
}

function closeConfig(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById('configBackdrop').classList.remove('open');
}

function togglePreviews(visible) {
  document.getElementById('miniPreviews').style.display = visible ? 'flex' : 'none';
}

function resetLocalPresets() {
  const language = TRANSLATIONS[window.currentLanguage] || TRANSLATIONS.ru;
  if (!confirm(language.confirmClear)) return;
  localStorage.removeItem('rank_presets');
  renderCustomPresets();
}

function setTheme(theme) {
  document.body.classList.remove('theme-white', 'theme-gray');
  if (theme === 'white') document.body.classList.add('theme-white');
  if (theme === 'gray') document.body.classList.add('theme-gray');
  document.querySelectorAll('.theme-option').forEach(button => button.classList.remove('active'));
  const activeButton = document.getElementById(`theme${theme[0].toUpperCase()}${theme.slice(1)}`);
  if (activeButton) activeButton.classList.add('active');
  localStorage.setItem('rank_theme', theme);
}

const TRANSLATIONS = {
  ru: {
    version: 'KYOTO RANK GEN v2.0', title: 'RANK TEXTURE ENGINE', active: 'ЛОКАЛЬНЫЙ ДВИЖОК: АКТИВЕН', config: '⚙ НАСТРОЙКИ СИСТЕМЫ',
    panels: ['ВИЗУАЛЬНЫЙ СТИЛЬ', 'ГЕОМЕТРИЯ', 'МОНИТОР РЕЗУЛЬТАТА', 'ЛОКАЛЬНАЯ КУЗНИЦА'],
    labels: ['НАЗВАНИЕ РАНГА', 'СЛОЖНОСТЬ ОСНОВЫ', 'ЦВЕТА ГРАДИЕНТА', 'ОТСТУП ПО X', 'ОТСТУП ПО Y', 'ТЕНЬ', 'ФОРМА РАМКИ', 'НАПРАВЛЕНИЕ ГРАДИЕНТА'],
    colors: ['ОСНОВНОЙ ЦВЕТ', 'СРЕДНИЙ ЦВЕТ 1', 'СРЕДНИЙ ЦВЕТ 2', 'КОНЕЧНЫЙ ЦВЕТ'],
    layers: ['2 СЛОЯ', '3 СЛОЯ', '4 СЛОЯ'], shadow: ['ТЕНЬ', 'ПЛОСКАЯ'], corners: ['СКРУГЛЁННАЯ', 'ПРЯМАЯ'], direction: ['ГОРИЗОНТАЛЬНО', 'ВЕРТИКАЛЬНО'],
    all: 'ВСЕ', tags: ['АДМИН', 'ТОКИО', 'ГЕЙМИНГ', 'ЭЛИТА', 'ГРАДИЕНТ'], save: '+ СОХРАНИТЬ ПАЛИТРУ',
    live: 'МОНИТОР РЕЗУЛЬТАТА', resolution: 'Разрешение:', scale: 'Масштаб: 8.0× от исходного', master: 'ГЛАВНЫЙ РЕНДЕР', optimized: '4× ОПТИМИЗИРОВАНО', raw: '1× ИСХОДНАЯ МАСКА',
    batch: '<strong>ЭКСПОРТ ПАКЕТА</strong>Готово к записи на диск.<br>Назначение: /exports/vfx_ranks/', download: '⇩ СКАЧАТЬ PNG', export: 'ЭКСПОРТ PNG ×16', restore: 'ВОССТАНОВИТЬ', disk: 'ИСПОЛЬЗОВАНИЕ ДИСКА',
    configTitle: 'НАСТРОЙКИ СИСТЕМЫ', languageTitle: 'Язык', languageDescription: 'Выберите язык интерфейса.', themeTitle: 'Тема', themeDescription: 'Изменить внешний вид интерфейса.', rankTextLabel: 'ЦВЕТ ТЕКСТА РАНГА', pixelEditorHint: 'Нажмите на ячейки, чтобы изменить пиксели ранга.', resetPixels: 'СБРОСИТЬ ПИКСЕЛИ', technicalPreviews: 'Технические превью', technicalPreviewsDescription: 'Показывать мини-превью 4× и 1×.', localMode: 'Локальный режим', localModeDescription: 'Все палитры хранятся в этом браузере.', activeStatus: 'АКТИВЕН', clearPalettes: 'ОЧИСТИТЬ СОХРАНЁННЫЕ ПАЛИТРЫ', confirmClear: 'Удалить все сохранённые палитры?', promptName: 'Введите имя пресета:', defaultPreset: 'Пресет', savedError: 'Не удалось сохранить пресет в локальном хранилище.'
  },
  en: {
    version: 'KYOTO RANK GEN v2.0', title: 'RANK TEXTURE ENGINE', active: 'LOCAL ENGINE: ACTIVE', config: '⚙ SYSTEM CONFIG',
    panels: ['VISUAL AESTHETICS', 'GEOMETRY', 'LIVE OUTPUT MONITOR', 'LOCAL FOUNDRY'],
    labels: ['PRIMARY RANK LABEL', 'SUBSTRATE COMPLEXITY', 'GRADIENT COLORS', 'PADDING X', 'PADDING Y', 'SHADOW', 'FRAME SHAPE', 'GRADIENT DIRECTION'],
    colors: ['CORE PIGMENT', 'MID COLOR 1', 'MID COLOR 2', 'END COLOR'],
    layers: ['2 LAYERS', '3 LAYERS', '4 LAYERS'], shadow: ['SHADOW', 'FLAT'], corners: ['ROUND', 'SQUARE'], direction: ['HORIZONTAL', 'VERTICAL'],
    all: 'ALL', tags: ['ADMIN', 'TOKYO', 'GAMING', 'ELITE', 'GRADIENT'], save: '+ SAVE CURRENT PALETTE',
    live: 'LIVE OUTPUT MONITOR', resolution: 'Resolution:', scale: 'Scale: 8.0× Native', master: 'MASTER RENDER VIEW', optimized: '4× OPTIMIZED', raw: '1× RAW MASK',
    batch: '<strong>Batch Export Engine</strong>Ready for local disk write.<br>Destination: /exports/vfx_ranks/', download: '⇩ DOWNLOAD PNG', export: 'EXPORT X16 PNG', restore: 'RESTORE STATE', disk: 'DISK USAGE',
    configTitle: 'SYSTEM CONFIG', languageTitle: 'Language', languageDescription: 'Choose interface language.', themeTitle: 'Theme', themeDescription: 'Change the interface appearance.', rankTextLabel: 'RANK TEXT COLOR', pixelEditorHint: 'Click cells to toggle rank pixels.', resetPixels: 'RESET PIXELS', technicalPreviews: 'Technical previews', technicalPreviewsDescription: 'Show the 4x and 1x inspection tiles.', localMode: 'Local mode', localModeDescription: 'All palettes stay in this browser.', activeStatus: 'ACTIVE', clearPalettes: 'CLEAR SAVED PALETTES', confirmClear: 'Delete all saved palettes?', promptName: 'Enter preset name:', defaultPreset: 'Preset', savedError: 'Unable to save the preset locally.'
  }
};

function setLanguage(language) {
  const text = TRANSLATIONS[language] || TRANSLATIONS.ru;
  document.documentElement.lang = language;
  document.title = 'Rank Texture Engine';
  document.querySelector('.version').textContent = text.version;
  document.querySelector('h1').textContent = text.title;
  document.querySelector('.header-status').textContent = text.active;
  document.querySelector('.header-config').textContent = text.config;
  document.querySelectorAll('.panel-title').forEach((element, index) => { element.textContent = text.panels[index]; });
  const mainLabels = document.querySelectorAll('.controls > .input-group > label');
  [0, 1, 2, 3, 4, 5, 6, 7].forEach((labelIndex, elementIndex) => {
    if (mainLabels[elementIndex]) mainLabels[elementIndex].firstChild.textContent = text.labels[labelIndex];
  });
  document.querySelectorAll('.color-input-block > span').forEach((element, index) => { element.textContent = text.colors[index]; });
  document.getElementById('gradType2').textContent = text.layers[0]; document.getElementById('gradType3').textContent = text.layers[1]; document.getElementById('gradType4').textContent = text.layers[2];
  document.getElementById('shadowOn').textContent = text.shadow[0]; document.getElementById('shadowOff').textContent = text.shadow[1];
  document.getElementById('cornerRound').textContent = text.corners[0]; document.getElementById('cornerSquare').textContent = text.corners[1];
  const directionButtons = document.querySelectorAll('.toggle-group')[3].querySelectorAll('.toggle-btn'); directionButtons[0].textContent = text.direction[0]; directionButtons[1].textContent = text.direction[1];
  const tagButtons = document.querySelectorAll('.tag-btn'); tagButtons[0].textContent = text.all; text.tags.forEach((tag, index) => { tagButtons[index + 1].textContent = tag; });
  document.querySelector('.btn-save').textContent = text.save;
  document.querySelector('.preview-head .panel-title').textContent = text.live;
  document.querySelector('.preview-meta span:first-child').innerHTML = `${text.resolution} <b id="resTop">${document.getElementById('resTop').textContent}</b>`;
  document.querySelector('.preview-meta span:nth-child(2)').textContent = text.scale;
  document.querySelector('.master-label').textContent = text.master;
  document.querySelector('#miniPreviews span:nth-of-type(1)').textContent = text.optimized;
  document.querySelector('#miniPreviews span:nth-of-type(2)').textContent = text.raw;
  document.querySelector('.batch-copy').innerHTML = text.batch;
  document.querySelector('.btn-main').textContent = text.download; document.querySelector('.btn-alt').textContent = text.export;
  document.querySelectorAll('[data-i18n]').forEach(element => { if (text[element.dataset.i18n]) element.textContent = text[element.dataset.i18n]; });
  document.querySelector('.config-reset').textContent = text.clearPalettes;
  document.getElementById('langRu').classList.toggle('active', language === 'ru'); document.getElementById('langEn').classList.toggle('active', language === 'en');
  document.getElementById('themeWhite').textContent = language === 'ru' ? 'БЕЛАЯ' : 'WHITE';
  document.getElementById('themeGray').textContent = language === 'ru' ? 'СЕРАЯ' : 'GRAY';
  document.getElementById('themeBlack').textContent = language === 'ru' ? 'ЧЁРНАЯ' : 'BLACK';
  localStorage.setItem('rank_language', language);
  window.currentLanguage = language;
  renderPresets();
  renderCustomPresets();
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeConfig();
});

window.onload = () => {
  init();
  setLanguage(localStorage.getItem('rank_language') || 'ru');
  setTheme(localStorage.getItem('rank_theme') || 'black');
};
