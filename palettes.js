const PALETTE_CATEGORIES = [
  'All',
  'Classic',
  'Vintage',
  'Pastel',
  'Retro',
  'Earthy',
  'Monochrome',
  'Neon',
  'Botanical',
];

const PALETTE_PRESETS = [
  // Classic
  { id: 'classic-ink', name: 'Classic Ink', category: 'Classic', base: '#ffffff', primary: '#1e293b', accent: '#ef4444' },
  { id: 'picnic-red', name: 'Picnic Red', category: 'Classic', base: '#fff7ed', primary: '#dc2626', accent: '#991b1b' },
  { id: 'navy-tartan', name: 'Navy Tartan', category: 'Classic', base: '#f8fafc', primary: '#1e3a8a', accent: '#eab308' },

  // Vintage
  { id: 'vintage-paper', name: 'Vintage Paper', category: 'Vintage', base: '#f4ecd8', primary: '#5c4033', accent: '#b85d3b', highlight: '#d4a373' },
  { id: 'antique-teal', name: 'Antique Teal', category: 'Vintage', base: '#f2e9e4', primary: '#22223b', accent: '#4a4e69', highlight: '#9a8c98' },
  { id: 'heirloom-rose', name: 'Heirloom Rose', category: 'Vintage', base: '#faf0ca', primary: '#6d2e46', accent: '#a26769', highlight: '#d5b9b2' },
  { id: 'warm-terracotta', name: 'Warm Terracotta', category: 'Vintage', base: '#f5ebe0', primary: '#9c4a35', accent: '#d5bdaf', highlight: '#6b705c' },
  { id: 'sage-cream', name: 'Sage & Cream', category: 'Vintage', base: '#fefae0', primary: '#606c38', accent: '#bc6c25', highlight: '#dda15e' },
  { id: 'dusty-denim', name: 'Dusty Denim', category: 'Vintage', base: '#f4f1de', primary: '#3d405b', accent: '#e07a5f', highlight: '#81b29a' },
  { id: 'retro-mustard', name: 'Retro Mustard', category: 'Vintage', base: '#fbf8cc', primary: '#5f0f40', accent: '#e36414', highlight: '#fb8b24' },
  { id: 'espresso-linen', name: 'Espresso & Linen', category: 'Vintage', base: '#ede0d4', primary: '#7f5539', accent: '#b08968', highlight: '#ddb892' },
  { id: 'coastal-vintage', name: 'Coastal Vintage', category: 'Vintage', base: '#f1faee', primary: '#1d3557', accent: '#e63946', highlight: '#457b9d' },
  { id: 'autumn-harvest', name: 'Autumn Harvest', category: 'Vintage', base: '#fff1e6', primary: '#6b2737', accent: '#e08e45', highlight: '#cb997e' },
  { id: 'botanical-parchment', name: 'Botanical Parchment', category: 'Vintage', base: '#f8edeb', primary: '#354f52', accent: '#84a98c', highlight: '#cad2c5' },

  // Pastel
  { id: 'pastel-mint', name: 'Pastel Mint', category: 'Pastel', base: '#f0fdfa', primary: '#14b8a6', accent: '#f43f5e' },
  { id: 'cotton-candy', name: 'Cotton Candy', category: 'Pastel', base: '#fff1f2', primary: '#fb7185', accent: '#38bdf8', highlight: '#fde047' },
  { id: 'lavender-dream', name: 'Lavender Dream', category: 'Pastel', base: '#f5f3ff', primary: '#8b5cf6', accent: '#f472b6', highlight: '#a7f3d0' },
  { id: 'peach-sorbet', name: 'Peach Sorbet', category: 'Pastel', base: '#fff7ed', primary: '#fb923c', accent: '#f43f5e', highlight: '#fdba74' },

  // Retro
  { id: 'retro-70s', name: 'Retro 70s', category: 'Retro', base: '#fef3c7', primary: '#d97706', accent: '#b91c1c', highlight: '#0f766e' },
  { id: 'bauhaus-pop', name: 'Bauhaus Pop', category: 'Retro', base: '#f8fafc', primary: '#1d4ed8', accent: '#dc2626', highlight: '#eab308' },
  { id: 'memphis-80s', name: 'Memphis 80s', category: 'Retro', base: '#fef9c3', primary: '#ec4899', accent: '#06b6d4', highlight: '#1e293b' },

  // Earthy
  { id: 'terracotta-sun', name: 'Terracotta Sun', category: 'Earthy', base: '#fdf8f6', primary: '#9a3412', accent: '#d97706', highlight: '#65a30d' },
  { id: 'desert-clay', name: 'Desert Clay', category: 'Earthy', base: '#f5ebe0', primary: '#7f5539', accent: '#b08968', highlight: '#ddb892' },
  { id: 'forest-plaid', name: 'Forest Plaid', category: 'Earthy', base: '#ecfdf5', primary: '#065f46', accent: '#d97706' },

  // Monochrome
  { id: 'noir-minimal', name: 'Noir Minimal', category: 'Monochrome', base: '#111827', primary: '#f9fafb', accent: '#9ca3af' },
  { id: 'swiss-grid', name: 'Swiss Grid', category: 'Monochrome', base: '#ffffff', primary: '#0f172a', accent: '#64748b' },
  { id: 'dark-gold', name: 'Dark Gold', category: 'Monochrome', base: '#0f172a', primary: '#334155', accent: '#f59e0b' },

  // Neon
  { id: 'cyber-neon', name: 'Cyber Neon', category: 'Neon', base: '#09090b', primary: '#22d3ee', accent: '#f43f5e', highlight: '#a3e635' },
  { id: 'synthwave', name: 'Synthwave', category: 'Neon', base: '#1e1b4b', primary: '#e879f9', accent: '#38bdf8', highlight: '#fbbf24' },

  // Botanical
  { id: 'sage-garden', name: 'Sage Garden', category: 'Botanical', base: '#f4f7f4', primary: '#3a5a40', accent: '#a3b18a', highlight: '#bc6c25' },
  { id: 'matcha-cream', name: 'Matcha Cream', category: 'Botanical', base: '#fefae0', primary: '#606c38', accent: '#283618', highlight: '#dda15e' },
];

window.PALETTE_CATEGORIES = PALETTE_CATEGORIES;
window.PALETTE_PRESETS = PALETTE_PRESETS;
