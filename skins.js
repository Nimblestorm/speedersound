// Skin registry. The looks themselves live in skins.css, keyed on <html data-skin>.
export const SKINS = [
  { id: 'scout', name: 'Scout Deck', note: 'The 74-Z console', theme: '#3a271e', swatch: 'linear-gradient(135deg,#7a5741,#3a271e)' },
  { id: 'gauge', name: 'Strut Gauge', note: 'Round needle gauge and hoses', theme: '#56433a', swatch: 'radial-gradient(circle,#efece2 40%,#8f8d85 45%,#56433a)' },
  { id: 'levers', name: 'Lever Cluster', note: 'Posts lean as you speed up', theme: '#33352c', swatch: 'linear-gradient(135deg,#b5b3aa,#33352c)' },
  { id: 'trooper', name: 'Scout Trooper', note: 'White armour, black visor', theme: '#e9e9e4', swatch: 'linear-gradient(#fff 55%,#0d0f10 55%)' },
  { id: 'recon', name: 'Republic Recon', note: 'BARC speeder stripes', theme: '#d9d5c9', swatch: 'linear-gradient(90deg,#ece9df 60%,#a3221a 60%)' },
  { id: 'sith', name: 'Sith Racer', note: 'Black and crimson', theme: '#0b0607', swatch: 'linear-gradient(135deg,#ff2a2a,#0b0607)' },
  { id: 'salvage', name: 'Salvage Yard', note: 'Patched rust and loose wiring', theme: '#3b2a20', swatch: 'url(greebles/salvage.svg) center/cover' },
  { id: 'curfew', name: 'Curfew', note: 'Occupation-issue steel', theme: '#1b1e21', swatch: 'url(greebles/curfew.svg) center/cover' },
  { id: 'ashfall', name: 'Ashfall', note: 'Sandblasted and cracked', theme: '#6b4128', swatch: 'url(greebles/ashfall.svg) center/cover' },
  { id: 'blackmarket', name: 'Black Market', note: 'Bare boards and cables', theme: '#0e1410', swatch: 'url(greebles/blackmarket.svg) center/cover' },
  { id: 'classic', name: 'Classic', note: 'The original screen', theme: '#15171a', swatch: 'linear-gradient(135deg,#ff8c1a,#15171a)' },
];

export const DEFAULT_SKIN = 'scout';

/** The stored id if it still names a skin, else the default. */
export const skinById = (id) => SKINS.find((s) => s.id === id) ?? SKINS.find((s) => s.id === DEFAULT_SKIN);
