
const state = {
  mode: 'single', // 'single' | 'bulk'
  category: 'All',
  type: 'checkerboard',
  size: 80,
  aspectRatio: 1,
  stroke: 4,
  rotation: 0,
  opacity: 100,
  waviness: 0,
  spacing: 0,
  jitter: 0,
  mergeType: '',
  mergeOpacity: 50,
  mergeScale: 1,
  mergeOffsetX: 0,
  mergeOffsetY: 0,
  mergeRotation: 0,
  mergeBlend: 'normal',
  wavySeed: 101,
  base: '#ffffff',
  primary: '#1e293b',
  accent: '#ef4444',
  highlight: '#eab308',
  tileOnly: false,
  artboardSize: 1200,
  artboardWidth: 1200,
  artboardHeight: 1200,
  isCustomArtboard: false,
  paletteCategory: 'All',
  paletteId: 'classic-ink',
  aiSvgTile: null,
  bulkItems: [],
};

// DOM Elements
const els = {
  modeSingleBtn: document.getElementById('modeSingleBtn'),
  modeBulkBtn: document.getElementById('modeBulkBtn'),
  singleView: document.getElementById('singleView'),
  bulkView: document.getElementById('bulkView'),
  undoBtn: document.getElementById('undoBtn'),
  redoBtn: document.getElementById('redoBtn'),
  randomizeInStyleBtn: document.getElementById('randomizeInStyleBtn'),
  randomizeBtn: document.getElementById('randomizeBtn'),
  categoryTabs: document.getElementById('categoryTabs'),
  patternGrid: document.getElementById('patternGrid'),
  patternCountBadge: document.getElementById('patternCountBadge'),
  reseedBtn: document.getElementById('reseedBtn'),
  sizeSlider: document.getElementById('sizeSlider'),
  sizeVal: document.getElementById('sizeVal'),
  aspectRatioSlider: document.getElementById('aspectRatioSlider'),
  aspectRatioVal: document.getElementById('aspectRatioVal'),
  strokeSlider: document.getElementById('strokeSlider'),
  strokeVal: document.getElementById('strokeVal'),
  rotationSlider: document.getElementById('rotationSlider'),
  rotationVal: document.getElementById('rotationVal'),
  opacitySlider: document.getElementById('opacitySlider'),
  opacityVal: document.getElementById('opacityVal'),
  wavinessSlider: document.getElementById('wavinessSlider'),
  wavinessVal: document.getElementById('wavinessVal'),
  spacingSlider: document.getElementById('spacingSlider'),
  spacingVal: document.getElementById('spacingVal'),
  jitterSlider: document.getElementById('jitterSlider'),
  jitterVal: document.getElementById('jitterVal'),
  mergeTypeSelect: document.getElementById('mergeTypeSelect'),
  mergeOpacitySlider: document.getElementById('mergeOpacitySlider'),
  mergeOpacityVal: document.getElementById('mergeOpacityVal'),
  mergeScaleSlider: document.getElementById('mergeScaleSlider'),
  mergeScaleVal: document.getElementById('mergeScaleVal'),
  mergeOffsetXSlider: document.getElementById('mergeOffsetXSlider'),
  mergeOffsetXVal: document.getElementById('mergeOffsetXVal'),
  mergeOffsetYSlider: document.getElementById('mergeOffsetYSlider'),
  mergeOffsetYVal: document.getElementById('mergeOffsetYVal'),
  mergeRotationSlider: document.getElementById('mergeRotationSlider'),
  mergeRotationVal: document.getElementById('mergeRotationVal'),
  mergeBlendSelect: document.getElementById('mergeBlendSelect'),
  paletteCategorySelect: document.getElementById('paletteCategorySelect'),
  palettePresetSelect: document.getElementById('palettePresetSelect'),
  shuffleColorsBtn: document.getElementById('shuffleColorsBtn'),
  colorBase: document.getElementById('colorBase'),
  colorPrimary: document.getElementById('colorPrimary'),
  colorAccent: document.getElementById('colorAccent'),
  colorHighlight: document.getElementById('colorHighlight'),
  tileOnlyCheck: document.getElementById('tileOnlyCheck'),
  artboardSizeSelect: document.getElementById('artboardSizeSelect'),
  customArtboardRow: document.getElementById('customArtboardRow'),
  customWidthInput: document.getElementById('customWidthInput'),
  customHeightInput: document.getElementById('customHeightInput'),
  applyCustomArtboardBtn: document.getElementById('applyCustomArtboardBtn'),
  manageApiKeysBtn: document.getElementById('manageApiKeysBtn'),
  apiKeysModal: document.getElementById('apiKeysModal'),
  closeApiKeysModalBtn: document.getElementById('closeApiKeysModalBtn'),
  newApiKeyInput: document.getElementById('newApiKeyInput'),
  addApiKeyBtn: document.getElementById('addApiKeyBtn'),
  apiKeysList: document.getElementById('apiKeysList'),
  geminiPromptInput: document.getElementById('geminiPromptInput'),
  generateGeminiBtn: document.getElementById('generateGeminiBtn'),
  geminiStatus: document.getElementById('geminiStatus'),
  exportSvgBtn: document.getElementById('exportSvgBtn'),
  exportPngBtn: document.getElementById('exportPngBtn'),
  exportJpgBtn: document.getElementById('exportJpgBtn'),
  activePatternLabel: document.getElementById('activePatternLabel'),
  previewContainer: document.getElementById('previewContainer'),
  bulkCountSelect: document.getElementById('bulkCountSelect'),
  bulkCustomCountInput: document.getElementById('bulkCustomCountInput'),
  bulkScopeSelect: document.getElementById('bulkScopeSelect'),
  generateBulkBtn: document.getElementById('generateBulkBtn'),
  bulkRandomInStyleBtn: document.getElementById('bulkRandomInStyleBtn'),
  bulkRandomAllBtn: document.getElementById('bulkRandomAllBtn'),
  resetColorHistoryBtn: document.getElementById('resetColorHistoryBtn'),
  bulkFormatSelect: document.getElementById('bulkFormatSelect'),
  bulkDownloadBtn: document.getElementById('bulkDownloadBtn'),
  bulkGrid: document.getElementById('bulkGrid'),
};

const HISTORY_LIMIT = 50;
const undoStack = [];
let historyIndex = -1;

function captureSnapshot() {
  return {
    type: state.type,
    size: state.size,
    aspectRatio: state.aspectRatio,
    stroke: state.stroke,
    rotation: state.rotation,
    opacity: state.opacity,
    waviness: state.waviness,
    spacing: state.spacing,
    jitter: state.jitter,
    wavySeed: state.wavySeed,
    base: state.base,
    primary: state.primary,
    accent: state.accent,
    highlight: state.highlight,
    paletteCategory: state.paletteCategory,
    paletteId: state.paletteId,
    aiSvgTile: state.aiSvgTile,
  };
}

function updateUndoRedoButtons() {
  els.undoBtn.disabled = historyIndex <= 0;
  els.redoBtn.disabled = historyIndex >= undoStack.length - 1;
}

function pushHistory() {
  const snap = captureSnapshot();
  if (historyIndex < undoStack.length - 1) {
    undoStack.splice(historyIndex + 1);
  }
  undoStack.push(snap);
  if (undoStack.length > HISTORY_LIMIT) {
    undoStack.shift();
  }
  historyIndex = undoStack.length - 1;
  updateUndoRedoButtons();
}

function applySnapshot(snap) {
  if (!snap) return;
  Object.assign(state, snap);
  syncControlsFromState();
  renderPatternGrid();
  renderPreview();
  updateUndoRedoButtons();
}

function undo() {
  if (historyIndex > 0) {
    historyIndex--;
    applySnapshot(undoStack[historyIndex]);
  }
}

function redo() {
  if (historyIndex < undoStack.length - 1) {
    historyIndex++;
    applySnapshot(undoStack[historyIndex]);
  }
}

let seedCounter = 0;
function nextUniqueSeed() {
  seedCounter += 1;
  return (Date.now() ^ (seedCounter * 2654435761)) >>> 0;
}

function init() {
  renderCategoryTabs();
  renderPatternGrid();
  renderMergeOptions();
  renderPaletteCategories();
  renderPalettePresets();
  syncControlsFromState();
  renderPreview();
  pushHistory();
  bindEvents();
}

function renderCategoryTabs() {
  els.categoryTabs.innerHTML = '';
  for (const cat of PATTERN_CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-tab ${state.category === cat ? 'active' : ''}`;
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      state.category = cat;
      renderCategoryTabs();
      renderPatternGrid();
    });
    els.categoryTabs.appendChild(btn);
  }
}

function getFilteredPatterns() {
  return state.category === 'All'
    ? PATTERNS
    : PATTERNS.filter((p) => p.category === state.category);
}

function renderPatternGrid() {
  const list = getFilteredPatterns();
  els.patternCountBadge.textContent = String(list.length);
  els.patternGrid.innerHTML = '';

  for (const pat of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pattern-btn ${state.type === pat.id ? 'active' : ''}`;
    btn.textContent = pat.name;
    btn.title = `${pat.name} (${pat.category})`;
    btn.addEventListener('click', () => {
      state.type = pat.id;
      renderPatternGrid();
      renderPreview();
    });
    els.patternGrid.appendChild(btn);
  }
}

function renderMergeOptions() {
  els.mergeTypeSelect.innerHTML = '<option value="">None</option>';
  for (const pat of PATTERNS) {
    const opt = document.createElement('option');
    opt.value = pat.id;
    opt.textContent = `${pat.name} (${pat.category})`;
    if (state.mergeType === pat.id) opt.selected = true;
    els.mergeTypeSelect.appendChild(opt);
  }
}

function renderPaletteCategories() {
  els.paletteCategorySelect.innerHTML = '';
  for (const cat of PALETTE_CATEGORIES) {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    if (cat === state.paletteCategory) opt.selected = true;
    els.paletteCategorySelect.appendChild(opt);
  }
}

function renderPalettePresets() {
  const list =
    state.paletteCategory === 'All'
      ? PALETTE_PRESETS
      : PALETTE_PRESETS.filter((p) => p.category === state.paletteCategory);

  els.palettePresetSelect.innerHTML = '';
  for (const pal of list) {
    const opt = document.createElement('option');
    opt.value = pal.id;
    opt.textContent = pal.name;
    if (pal.id === state.paletteId) opt.selected = true;
    els.palettePresetSelect.appendChild(opt);
  }
}

function applyPalette(palette) {
  if (!palette) return;
  state.paletteId = palette.id;
  state.base = palette.base;
  state.primary = palette.primary;
  state.accent = palette.accent;
  state.highlight = palette.highlight || palette.accent;
  syncControlsFromState();
  renderPreview();
}

function syncControlsFromState() {
  els.sizeSlider.value = state.size;
  els.sizeVal.textContent = `${state.size}px`;

  els.aspectRatioSlider.value = state.aspectRatio;
  els.aspectRatioVal.textContent = `${Number(state.aspectRatio).toFixed(2)}×`;

  els.strokeSlider.value = state.stroke;
  els.strokeVal.textContent = `${state.stroke}px`;

  els.rotationSlider.value = state.rotation;
  els.rotationVal.textContent = `${state.rotation}°`;

  els.opacitySlider.value = state.opacity;
  els.opacityVal.textContent = `${state.opacity}%`;

  els.wavinessSlider.value = state.waviness;
  els.wavinessVal.textContent = `${state.waviness}%`;

  els.spacingSlider.value = state.spacing;
  els.spacingVal.textContent = `${state.spacing}px`;

  els.jitterSlider.value = state.jitter;
  els.jitterVal.textContent = `${state.jitter}%`;

  els.mergeTypeSelect.value = state.mergeType;
  els.mergeOpacitySlider.value = state.mergeOpacity;
  els.mergeOpacityVal.textContent = `${state.mergeOpacity}%`;
  els.mergeScaleSlider.value = state.mergeScale;
  els.mergeScaleVal.textContent = `${Number(state.mergeScale).toFixed(2)}×`;
  els.mergeOffsetXSlider.value = state.mergeOffsetX;
  els.mergeOffsetXVal.textContent = `${state.mergeOffsetX}%`;
  els.mergeOffsetYSlider.value = state.mergeOffsetY;
  els.mergeOffsetYVal.textContent = `${state.mergeOffsetY}%`;
  els.mergeRotationSlider.value = state.mergeRotation;
  els.mergeRotationVal.textContent = `${state.mergeRotation}°`;
  els.mergeBlendSelect.value = state.mergeBlend;

  els.colorBase.value = state.base;
  els.colorPrimary.value = state.primary;
  els.colorAccent.value = state.accent;
  els.colorHighlight.value = state.highlight;
}

function renderPreview() {
  const w = state.isCustomArtboard ? state.artboardWidth : state.artboardSize;
  const h = state.isCustomArtboard ? state.artboardHeight : state.artboardSize;
  els.previewContainer.style.aspectRatio = `${w} / ${h}`;

  if (state.aiSvgTile) {
    els.activePatternLabel.textContent = `Gemini AI Pattern · ${w} × ${h} px`;
    els.previewContainer.innerHTML = buildAiPreviewSVG(state.aiSvgTile, w, h, false);
    return;
  }
  const pat = PATTERNS.find((p) => p.id === state.type);
  const name = pat ? pat.name : state.type;
  els.activePatternLabel.textContent = `${name} · ${state.size}px · ${state.rotation}° · ${w} × ${h} px · Seed #${state.wavySeed}`;
  els.previewContainer.innerHTML = buildSVG(state, { forExport: false });
}

function buildAiPreviewSVG(tileSvg, w, h, forExport) {
  const innerMatch = tileSvg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  const inner = innerMatch ? innerMatch[1] : tileSvg;
  if (forExport && state.tileOnly) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">${inner}</svg>`;
  }
  const preserve = forExport ? '' : ' preserveAspectRatio="xMidYMid slice"';
  return `${forExport ? '<?xml version="1.0" encoding="UTF-8"?>\n' : ''}<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"${preserve}>
  <defs>
    <pattern id="pat-pro-ai-tile" width="200" height="200" patternUnits="userSpaceOnUse">
      ${inner}
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#pat-pro-ai-tile)" />
</svg>`;
}

function setMode(mode) {
  state.mode = mode;
  els.modeSingleBtn.classList.toggle('active', mode === 'single');
  els.modeBulkBtn.classList.toggle('active', mode === 'bulk');
  els.singleView.classList.toggle('hidden', mode !== 'single');
  els.bulkView.classList.toggle('hidden', mode !== 'bulk');

  if (mode === 'bulk' && state.bulkItems.length === 0) {
    renderBulkGrid();
  }
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const COLOR_HISTORY_KEY = 'pat_pro_color_history_v1';

function loadColorHistory() {
  try {
    return JSON.parse(localStorage.getItem(COLOR_HISTORY_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveColorHistory(history) {
  try {
    localStorage.setItem(COLOR_HISTORY_KEY, JSON.stringify(history));
  } catch {
    // ignore storage quota errors
  }
}

function pickUniqueColorsForPattern(patId, history) {
  if (!history[patId]) history[patId] = [];
  const used = new Set(history[patId]);

  for (let attempt = 0; attempt < 40; attempt++) {
    const pal = PALETTE_PRESETS[randomInt(0, PALETTE_PRESETS.length - 1)];
    const colors = shuffleArray([
      pal.base,
      pal.primary,
      pal.accent,
      pal.highlight || pal.accent,
    ]);
    const sig = colors.join('|');
    if (!used.has(sig)) {
      used.add(sig);
      history[patId].push(sig);
      return { colors, paletteId: pal.id };
    }
  }

  // Fallback: generate a unique random tint if all preset permutations were exhausted
  const pal = PALETTE_PRESETS[randomInt(0, PALETTE_PRESETS.length - 1)];
  const colors = shuffleArray([
    pal.base,
    pal.primary,
    pal.accent,
    pal.highlight || pal.accent,
  ]);
  history[patId].push(colors.join('|'));
  return { colors, paletteId: pal.id };
}

const BLEND_MODES = ['normal', 'multiply', 'screen', 'overlay'];

function randomMergeProps() {
  const useMerge = Math.random() < 0.55;
  if (!useMerge) {
    return {
      mergeType: '',
      mergeOpacity: 50,
      mergeScale: 1,
      mergeOffsetX: 0,
      mergeOffsetY: 0,
      mergeRotation: 0,
      mergeBlend: 'normal',
    };
  }
  const mergePat = PATTERNS[randomInt(0, PATTERNS.length - 1)];
  return {
    mergeType: mergePat.id,
    mergeOpacity: randomInt(25, 75),
    mergeScale: Number((randomInt(10, 30) * 0.05).toFixed(2)),
    mergeOffsetX: randomInt(0, 50),
    mergeOffsetY: randomInt(0, 50),
    mergeRotation: randomInt(0, 12) * 15,
    mergeBlend: BLEND_MODES[randomInt(0, BLEND_MODES.length - 1)],
  };
}

/**
 * Generates N unique pattern variations with anti-similarity randomization:
 * unique seed, scale, rotation, stroke weight, waviness, and deduplicated palette.
 */
function generateBulkVariations() {
  const count =
    els.bulkCountSelect.value === 'custom'
      ? Math.min(200, Math.max(1, Number(els.bulkCustomCountInput.value) || 10))
      : Number(els.bulkCountSelect.value) || 10;
  const scope = els.bulkScopeSelect.value;
  const currentPat = PATTERNS.find((p) => p.id === state.type) || PATTERNS[0];
  const pool =
    scope === 'CurrentPattern'
      ? [currentPat]
      : scope === 'Current'
      ? getFilteredPatterns()
      : PATTERNS;

  const history = loadColorHistory();
  state.bulkItems = [];
  const baseTimestamp = Date.now() % 100000;

  for (let i = 0; i < count; i++) {
    const pat = pool[randomInt(0, pool.length - 1)];
    const { colors, paletteId } = pickUniqueColorsForPattern(pat.id, history);

    const itemState = {
      ...state,
      type: pat.id,
      size: randomInt(40, 160),
      stroke: Number((randomInt(2, 16) * 0.5).toFixed(1)),
      rotation: randomInt(0, 23) * 15,
      opacity: randomInt(75, 100),
      waviness: randomInt(0, 65),
      wavySeed: nextUniqueSeed(),
      base: colors[0],
      primary: colors[1],
      accent: colors[2],
      highlight: colors[3],
      paletteId,
      ...randomMergeProps(),
    };
    state.bulkItems.push({ pat, itemState });
  }

  saveColorHistory(history);
  renderBulkGrid();
}

function renderBulkGrid() {
  els.bulkGrid.innerHTML = '';
  if (state.bulkItems.length === 0) {
    els.bulkGrid.innerHTML = '<p class="hint-text" style="grid-column: 1 / -1; text-align: center; padding: 40px 16px;">Choose a variation count and click <strong>⚡ Generate Batch</strong>, <strong>✨ Random In Style</strong>, or <strong>🎲 Random All</strong> to create unique patterns.</p>';
    return;
  }
  state.bulkItems.forEach(({ pat, itemState }, idx) => {
    const card = document.createElement('div');
    card.className = 'bulk-card';
    card.title = 'Click to load into Single Studio';

    const thumb = document.createElement('div');
    thumb.className = 'bulk-thumb';
    thumb.innerHTML = buildSVG(itemState, { forExport: false });

    const meta = document.createElement('div');
    meta.className = 'bulk-card-meta';
    meta.innerHTML = `
      <span class="bulk-card-title">#${idx + 1} ${pat.name}</span>
      <span class="bulk-card-sub">${itemState.size}px · ${itemState.rotation}°</span>
    `;

    card.appendChild(thumb);
    card.appendChild(meta);
    card.addEventListener('click', () => {
      Object.assign(state, itemState);
      syncControlsFromState();
      renderPatternGrid();
      renderPreview();
      setMode('single');
    });

    els.bulkGrid.appendChild(card);
  });
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildExportSVGString(targetState) {
  if (targetState.aiSvgTile) {
    const w = targetState.isCustomArtboard ? targetState.artboardWidth : targetState.artboardSize;
    const h = targetState.isCustomArtboard ? targetState.artboardHeight : targetState.artboardSize;
    return buildAiPreviewSVG(targetState.aiSvgTile, w, h, true);
  }
  let svgStr = buildSVG(targetState, { forExport: true });
  if (!targetState.tileOnly && targetState.isCustomArtboard) {
    const w = targetState.artboardWidth || 1200;
    const h = targetState.artboardHeight || 1200;
    svgStr = svgStr.replace(
      /width="\d+" height="\d+" viewBox="0 0 \d+ \d+"/,
      `width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"`
    );
  }
  return svgStr;
}

function exportSVG(targetState, filenamePrefix) {
  const svgStr = buildExportSVGString(targetState);
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, `${filenamePrefix}.svg`);
}

function renderRasterBlob(targetState, format) {
  return new Promise((resolve) => {
    const w = targetState.tileOnly
      ? targetState.size
      : targetState.isCustomArtboard
      ? targetState.artboardWidth
      : targetState.artboardSize;
    const h = targetState.tileOnly
      ? targetState.size
      : targetState.isCustomArtboard
      ? targetState.artboardHeight
      : targetState.artboardSize;

    const svgStr = buildExportSVGString(targetState);
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (format === 'jpg') {
        ctx.fillStyle = targetState.base || '#ffffff';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
      canvas.toBlob((blob) => resolve(blob), mime, 0.95);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}

function exportRaster(targetState, format, filenamePrefix) {
  const w = targetState.tileOnly
    ? targetState.size
    : targetState.isCustomArtboard
    ? targetState.artboardWidth
    : targetState.artboardSize;
  const h = targetState.tileOnly
    ? targetState.size
    : targetState.isCustomArtboard
    ? targetState.artboardHeight
    : targetState.artboardSize;

  const svgStr = buildExportSVGString(targetState);
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (format === 'jpg') {
      ctx.fillStyle = targetState.base || '#ffffff';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);

    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    canvas.toBlob(
      (blob) => {
        if (blob) triggerDownload(blob, `${filenamePrefix}.${format}`);
      },
      mime,
      0.95
    );
  };
  img.src = url;
}

function bindEvents() {
  els.undoBtn.addEventListener('click', undo);
  els.redoBtn.addEventListener('click', redo);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      const key = e.key.toLowerCase();
      if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (key === 'y' || (key === 'z' && e.shiftKey)) {
        e.preventDefault();
        redo();
      }
    }
  });

  els.modeSingleBtn.addEventListener('click', () => setMode('single'));
  els.modeBulkBtn.addEventListener('click', () => setMode('bulk'));

  els.randomizeInStyleBtn.addEventListener('click', () => {
    const pal = PALETTE_PRESETS[randomInt(0, PALETTE_PRESETS.length - 1)];
    state.size = randomInt(40, 160);
    state.aspectRatio = Number((randomInt(10, 40) * 0.05).toFixed(2));
    state.stroke = Number((randomInt(2, 16) * 0.5).toFixed(1));
    state.rotation = randomInt(0, 23) * 15;
    state.waviness = randomInt(0, 60);
    state.wavySeed = nextUniqueSeed();
    Object.assign(state, randomMergeProps());
    applyPalette(pal);
    pushHistory();
  });

  els.randomizeBtn.addEventListener('click', () => {
    const pat = PATTERNS[randomInt(0, PATTERNS.length - 1)];
    const pal = PALETTE_PRESETS[randomInt(0, PALETTE_PRESETS.length - 1)];
    state.type = pat.id;
    state.size = randomInt(40, 160);
    state.stroke = Number((randomInt(2, 16) * 0.5).toFixed(1));
    state.rotation = randomInt(0, 23) * 15;
    state.waviness = randomInt(0, 60);
    state.wavySeed = nextUniqueSeed();
    Object.assign(state, randomMergeProps());
    applyPalette(pal);
    renderPatternGrid();
    pushHistory();
  });

  els.reseedBtn.addEventListener('click', () => {
    state.wavySeed = randomInt(1, 999999);
    if (state.waviness === 0) state.waviness = 25;
    syncControlsFromState();
    renderPreview();
  });

  els.sizeSlider.addEventListener('input', (e) => {
    state.size = Number(e.target.value);
    els.sizeVal.textContent = `${state.size}px`;
    renderPreview();
  });

  els.aspectRatioSlider.addEventListener('input', (e) => {
    state.aspectRatio = Number(e.target.value);
    els.aspectRatioVal.textContent = `${state.aspectRatio.toFixed(2)}×`;
    renderPreview();
  });

  els.strokeSlider.addEventListener('input', (e) => {
    state.stroke = Number(e.target.value);
    els.strokeVal.textContent = `${state.stroke}px`;
    renderPreview();
  });

  els.rotationSlider.addEventListener('input', (e) => {
    state.rotation = Number(e.target.value);
    els.rotationVal.textContent = `${state.rotation}°`;
    renderPreview();
  });

  els.opacitySlider.addEventListener('input', (e) => {
    state.opacity = Number(e.target.value);
    els.opacityVal.textContent = `${state.opacity}%`;
    renderPreview();
  });

  els.wavinessSlider.addEventListener('input', (e) => {
    state.waviness = Number(e.target.value);
    els.wavinessVal.textContent = `${state.waviness}%`;
    renderPreview();
  });

  els.spacingSlider.addEventListener('input', (e) => {
    state.spacing = Number(e.target.value);
    els.spacingVal.textContent = `${state.spacing}px`;
    renderPreview();
  });

  els.jitterSlider.addEventListener('input', (e) => {
    state.jitter = Number(e.target.value);
    els.jitterVal.textContent = `${state.jitter}%`;
    renderPreview();
  });

  els.mergeTypeSelect.addEventListener('change', (e) => {
    state.mergeType = e.target.value;
    renderPreview();
    pushHistory();
  });

  els.mergeOpacitySlider.addEventListener('input', (e) => {
    state.mergeOpacity = Number(e.target.value);
    els.mergeOpacityVal.textContent = `${state.mergeOpacity}%`;
    renderPreview();
  });

  els.mergeScaleSlider.addEventListener('input', (e) => {
    state.mergeScale = Number(e.target.value);
    els.mergeScaleVal.textContent = `${state.mergeScale.toFixed(2)}×`;
    renderPreview();
  });

  els.mergeOffsetXSlider.addEventListener('input', (e) => {
    state.mergeOffsetX = Number(e.target.value);
    els.mergeOffsetXVal.textContent = `${state.mergeOffsetX}%`;
    renderPreview();
  });

  els.mergeOffsetYSlider.addEventListener('input', (e) => {
    state.mergeOffsetY = Number(e.target.value);
    els.mergeOffsetYVal.textContent = `${state.mergeOffsetY}%`;
    renderPreview();
  });

  els.mergeRotationSlider.addEventListener('input', (e) => {
    state.mergeRotation = Number(e.target.value);
    els.mergeRotationVal.textContent = `${state.mergeRotation}°`;
    renderPreview();
  });

  els.mergeBlendSelect.addEventListener('change', (e) => {
    state.mergeBlend = e.target.value;
    renderPreview();
    pushHistory();
  });

  els.paletteCategorySelect.addEventListener('change', (e) => {
    state.paletteCategory = e.target.value;
    renderPalettePresets();
    const firstId = els.palettePresetSelect.value;
    const pal = PALETTE_PRESETS.find((p) => p.id === firstId);
    if (pal) applyPalette(pal);
  });

  els.palettePresetSelect.addEventListener('change', (e) => {
    const pal = PALETTE_PRESETS.find((p) => p.id === e.target.value);
    if (pal) applyPalette(pal);
  });

  els.shuffleColorsBtn.addEventListener('click', () => {
    const shuffled = shuffleArray([state.base, state.primary, state.accent, state.highlight]);
    [state.base, state.primary, state.accent, state.highlight] = shuffled;
    syncControlsFromState();
    renderPreview();
  });

  [
    [els.colorBase, 'base'],
    [els.colorPrimary, 'primary'],
    [els.colorAccent, 'accent'],
    [els.colorHighlight, 'highlight'],
  ].forEach(([input, key]) => {
    input.addEventListener('input', (e) => {
      state[key] = e.target.value;
      renderPreview();
    });
  });

  els.tileOnlyCheck.addEventListener('change', (e) => {
    state.tileOnly = e.target.checked;
  });

  els.artboardSizeSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'custom') {
      state.isCustomArtboard = true;
      els.customArtboardRow.classList.remove('hidden');
    } else if (val.includes('x')) {
      const [w, h] = val.split('x').map(Number);
      state.isCustomArtboard = true;
      state.artboardWidth = w;
      state.artboardHeight = h;
      els.customWidthInput.value = w;
      els.customHeightInput.value = h;
      els.customArtboardRow.classList.remove('hidden');
    } else {
      state.isCustomArtboard = false;
      state.artboardSize = Number(val);
      els.customArtboardRow.classList.add('hidden');
    }
    renderPreview();
  });

  els.applyCustomArtboardBtn.addEventListener('click', () => {
    state.artboardWidth = Math.min(10000, Math.max(100, Number(els.customWidthInput.value) || 1200));
    state.artboardHeight = Math.min(10000, Math.max(100, Number(els.customHeightInput.value) || 1200));
    els.customWidthInput.value = state.artboardWidth;
    els.customHeightInput.value = state.artboardHeight;
    renderPreview();
  });

  els.customWidthInput.addEventListener('input', (e) => {
    state.artboardWidth = Math.min(10000, Math.max(100, Number(e.target.value) || 1200));
  });

  els.customHeightInput.addEventListener('input', (e) => {
    state.artboardHeight = Math.min(10000, Math.max(100, Number(e.target.value) || 1200));
  });

  els.resetColorHistoryBtn.addEventListener('click', () => {
    localStorage.removeItem(COLOR_HISTORY_KEY);
    generateBulkVariations();
  });

  [
    els.sizeSlider,
    els.aspectRatioSlider,
    els.strokeSlider,
    els.rotationSlider,
    els.opacitySlider,
    els.wavinessSlider,
    els.spacingSlider,
    els.jitterSlider,
    els.colorBase,
    els.colorPrimary,
    els.colorAccent,
    els.colorHighlight,
  ].forEach((el) => {
    el.addEventListener('change', pushHistory);
  });

  const GEMINI_KEYS_STORAGE = 'pat_pro_gemini_keys';
  let geminiKeyIndex = 0;

  function loadGeminiKeys() {
    try {
      const parsed = JSON.parse(localStorage.getItem(GEMINI_KEYS_STORAGE) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveGeminiKeys(keys) {
    localStorage.setItem(GEMINI_KEYS_STORAGE, JSON.stringify(keys));
  }

  function renderApiKeysList() {
    const keys = loadGeminiKeys();
    els.apiKeysList.innerHTML = '';
    if (keys.length === 0) {
      els.apiKeysList.innerHTML = '<span class="hint-text">No API keys saved yet.</span>';
      return;
    }
    keys.forEach((k, idx) => {
      const row = document.createElement('div');
      row.className = 'api-key-row';
      const masked = k.length > 10 ? `${k.slice(0, 6)}••••${k.slice(-4)}` : '••••••';
      row.innerHTML = `<span>Key #${idx + 1}: ${masked}</span>`;
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-link';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        const updated = loadGeminiKeys().filter((_, i) => i !== idx);
        saveGeminiKeys(updated);
        renderApiKeysList();
      });
      row.appendChild(delBtn);
      els.apiKeysList.appendChild(row);
    });
  }

  els.manageApiKeysBtn.addEventListener('click', () => {
    renderApiKeysList();
    els.apiKeysModal.classList.remove('hidden');
  });

  els.closeApiKeysModalBtn.addEventListener('click', () => {
    els.apiKeysModal.classList.add('hidden');
  });

  els.apiKeysModal.addEventListener('click', (e) => {
    if (e.target === els.apiKeysModal) els.apiKeysModal.classList.add('hidden');
  });

  els.addApiKeyBtn.addEventListener('click', () => {
    const val = els.newApiKeyInput.value.trim();
    if (!val) return;
    const keys = loadGeminiKeys();
    if (!keys.includes(val)) {
      keys.push(val);
      saveGeminiKeys(keys);
    }
    els.newApiKeyInput.value = '';
    renderApiKeysList();
  });

  els.generateGeminiBtn.addEventListener('click', async () => {
    const keys = loadGeminiKeys();
    const prompt = els.geminiPromptInput.value.trim() || 'Botanical line art seamless tile';
    if (keys.length === 0) {
      els.geminiStatus.textContent = 'Please add a Gemini API key first.';
      els.apiKeysModal.classList.remove('hidden');
      renderApiKeysList();
      return;
    }
    els.geminiStatus.textContent = 'Generating with Gemini...';
    els.generateGeminiBtn.disabled = true;

    let lastError = 'Unknown error';
    let success = false;

    for (let attempt = 0; attempt < keys.length; attempt++) {
      const idx = (geminiKeyIndex + attempt) % keys.length;
      const apiKey = keys[idx];
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `Return ONLY a clean, valid 200x200 seamless SVG tile (<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">...</svg>) with editable <path>, <circle>, or <rect> elements for: ${prompt}. No markdown fences, no explanation.`,
                    },
                  ],
                },
              ],
            }),
          }
        );
        if (res.status === 429 || res.status === 401 || res.status === 403) {
          lastError = `Key #${idx + 1} failed (HTTP ${res.status}), rotating...`;
          continue;
        }
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const match = raw.match(/<svg[\s\S]*?<\/svg>/i);
        if (!match) {
          lastError = data?.error?.message || 'No valid SVG returned.';
          continue;
        }
        state.aiSvgTile = match[0];
        geminiKeyIndex = (idx + 1) % keys.length;
        els.geminiStatus.textContent = `Generated (Key #${idx + 1})!`;
        renderPreview();
        pushHistory();
        success = true;
        break;
      } catch (err) {
        lastError = err.message;
      }
    }

    if (!success) {
      els.geminiStatus.textContent = `Failed: ${lastError}`;
    }
    els.generateGeminiBtn.disabled = false;
  });

  els.exportSvgBtn.addEventListener('click', () => {
    exportSVG(state, `pat-pro-${state.type}-${state.wavySeed}`);
  });

  els.exportPngBtn.addEventListener('click', () => {
    exportRaster(state, 'png', `pat-pro-${state.type}-${state.wavySeed}`);
  });

  els.exportJpgBtn.addEventListener('click', () => {
    exportRaster(state, 'jpg', `pat-pro-${state.type}-${state.wavySeed}`);
  });

  els.generateBulkBtn.addEventListener('click', generateBulkVariations);

  els.bulkRandomInStyleBtn.addEventListener('click', () => {
    els.bulkScopeSelect.value = 'CurrentPattern';
    generateBulkVariations();
  });

  els.bulkRandomAllBtn.addEventListener('click', () => {
    els.bulkScopeSelect.value = 'All';
    generateBulkVariations();
  });

  els.bulkCountSelect.addEventListener('change', (e) => {
    els.bulkCustomCountInput.classList.toggle('hidden', e.target.value !== 'custom');
  });

  els.bulkDownloadBtn.addEventListener('click', async () => {
    if (state.bulkItems.length === 0) return;
    const fmt = els.bulkFormatSelect.value;

    if (typeof JSZip === 'undefined') {
      state.bulkItems.forEach(({ pat, itemState }, idx) => {
        setTimeout(() => {
          const name = `pat-pro-bulk-${idx + 1}-${pat.id}-${itemState.wavySeed}`;
          if (fmt === 'svg') exportSVG(itemState, name);
          else exportRaster(itemState, fmt, name);
        }, idx * 180);
      });
      return;
    }

    const zip = new JSZip();
    els.bulkDownloadBtn.disabled = true;
    els.bulkDownloadBtn.textContent = '⏳ Zipping...';

    try {
      for (let idx = 0; idx < state.bulkItems.length; idx++) {
        const { pat, itemState } = state.bulkItems[idx];
        const name = `pat-pro-bulk-${idx + 1}-${pat.id}-${itemState.wavySeed}`;
        if (fmt === 'svg') {
          zip.file(`${name}.svg`, buildExportSVGString(itemState));
        } else {
          const blob = await renderRasterBlob(itemState, fmt);
          if (blob) zip.file(`${name}.${fmt}`, blob);
        }
      }
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      triggerDownload(zipBlob, `pat-pro-bulk-${state.bulkItems.length}-${fmt}.zip`);
    } finally {
      els.bulkDownloadBtn.disabled = false;
      els.bulkDownloadBtn.textContent = '⬇ Bulk Download';
    }
  });
}

init();
