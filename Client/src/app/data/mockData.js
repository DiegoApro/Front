export const categoryLabels = {
  titular: 'Remera Titular',
  suplente: 'Remera Suplente',
  retro: 'Retro',
  fan: 'Versión Fan',
  jugador: 'Versión Jugador',
};

export const teams = [
  { id: '1', name: 'Argentinos Juniors', league: 'Primera División', country: 'Argentina' },
  { id: '2', name: 'Barracas Central',   league: 'Primera División', country: 'Argentina' },
  { id: '3', name: 'Boca Juniors',       league: 'Primera División', country: 'Argentina' },
  { id: '4', name: 'Huracán',            league: 'Primera División', country: 'Argentina' },
  { id: '5', name: 'River Plate',        league: 'Primera División', country: 'Argentina' },
  { id: '6', name: 'San Lorenzo',        league: 'Primera División', country: 'Argentina' },
  { id: '7', name: 'Vélez Sarsfield',    league: 'Primera División', country: 'Argentina' },
  { id: '8', name: 'Deportivo Riestra',  league: 'Primera División', country: 'Argentina' },
];

// Fotos reales de camisetas de fútbol (Unsplash, URLs verificadas)
const IMG = {
  // Camisetas — blancos y claros
  jersey_white_1: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=500&fit=crop&crop=center',
  jersey_white_2: 'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=500&fit=crop&crop=center',
  jersey_white_3: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=500&fit=crop&crop=center',
  // Camisetas — colores oscuros / azul
  jersey_dark_1:  'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=500&fit=crop&crop=center',
  jersey_dark_2:  'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=500&fit=crop&crop=center',
  jersey_dark_3:  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&fit=crop&crop=center',
  // Camisetas — rojos / coloridas
  jersey_red_1:   'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=500&fit=crop&crop=center',
  jersey_red_2:   'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=500&fit=crop&crop=center',
  jersey_red_3:   'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&fit=crop&crop=center',
  // Jugador con camiseta en cancha
  player_action_1: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=500&fit=crop&crop=center',
  player_action_2: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=500&fit=crop&crop=center',
  player_action_3: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&fit=crop&crop=center',
  player_action_4: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&fit=crop&crop=center',
  player_action_5: 'https://images.unsplash.com/photo-1570498839593-e565b39455fc?w=500&fit=crop&crop=center',
  // Retro / coleccionables
  retro_1: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=500&fit=crop&crop=center',
  retro_2: 'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?w=500&fit=crop&crop=center',
  retro_3: 'https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?w=500&fit=crop&crop=center',
  retro_4: 'https://images.unsplash.com/photo-1587385789097-0197a7fbd179?w=500&fit=crop&crop=center',
  // Versión fan / tribuna
  fan_1: 'https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=500&fit=crop&crop=center',
  fan_2: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=500&fit=crop&crop=center',
  // Ya usados (p1-p8 usan imágenes locales, pero los guardamos por si acaso)
  argentinos: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=500',
  barracas:   'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=500',
  boca:       'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500',
  huracan:    'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=500',
  river:      'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=500',
  sanlorenzo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500',
  velez:      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500',
  riestra:    'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aae?w=500',
};

export const products = [
  // ─────────────────────────────────────────────────────────────────
  // ARGENTINOS JUNIORS (teamId: '1')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p1', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.argentinos, inStock: true, category: 'titular',
  },
  {
    id: 'p1b', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'away', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_white_1, inStock: true, category: 'suplente',
  },
  {
    id: 'p1c', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2006', price: 89990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.retro_1, inStock: true, category: 'retro',
  },
  {
    id: 'p1d', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.fan_1, inStock: true, category: 'fan',
  },
  {
    id: 'p1e', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.player_action_1, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // BARRACAS CENTRAL (teamId: '2')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p2', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.barracas, inStock: true, category: 'suplente',
  },
  {
    id: 'p2b', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_red_1, inStock: true, category: 'titular',
  },
  {
    id: 'p2c', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2010', price: 84990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.retro_2, inStock: true, category: 'retro',
  },
  {
    id: 'p2d', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.fan_2, inStock: false, category: 'fan',
  },
  {
    id: 'p2e', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 99990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.player_action_2, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // BOCA JUNIORS (teamId: '3')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p3', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2026', price: 84990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.boca, inStock: true, category: 'titular',
  },
  {
    id: 'p3b', teamId: '3', teamName: 'Boca Juniors',
    type: 'away', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_white_2, inStock: true, category: 'suplente',
  },
  {
    id: 'p3c', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2000', price: 94990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.retro_3, inStock: true, category: 'retro',
  },
  {
    id: 'p3d', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2026', price: 64990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.jersey_dark_1, inStock: true, category: 'fan',
  },
  {
    id: 'p3e', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2026', price: 109990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.player_action_3, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // HURACÁN (teamId: '4')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p4', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '1994', price: 89990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.huracan, inStock: true, category: 'retro',
  },
  {
    id: 'p4b', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_red_2, inStock: true, category: 'titular',
  },
  {
    id: 'p4c', teamId: '4', teamName: 'Huracán',
    type: 'away', season: '2026', price: 74990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.jersey_white_3, inStock: true, category: 'suplente',
  },
  {
    id: 'p4d', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.player_action_4, inStock: true, category: 'fan',
  },
  {
    id: 'p4e', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.jersey_dark_2, inStock: false, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // RIVER PLATE (teamId: '5')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p5', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.river, inStock: true, category: 'jugador',
  },
  {
    id: 'p5b', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '2026', price: 84990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.jersey_white_1, inStock: true, category: 'titular',
  },
  {
    id: 'p5c', teamId: '5', teamName: 'River Plate',
    type: 'away', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_dark_3, inStock: true, category: 'suplente',
  },
  {
    id: 'p5d', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '1986', price: 99990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.retro_4, inStock: true, category: 'retro',
  },
  {
    id: 'p5e', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '2026', price: 64990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.player_action_5, inStock: true, category: 'fan',
  },

  // ─────────────────────────────────────────────────────────────────
  // SAN LORENZO (teamId: '6')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p6', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.sanlorenzo, inStock: true, category: 'fan',
  },
  {
    id: 'p6b', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_red_3, inStock: true, category: 'titular',
  },
  {
    id: 'p6c', teamId: '6', teamName: 'San Lorenzo',
    type: 'away', season: '2026', price: 74990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.jersey_white_2, inStock: true, category: 'suplente',
  },
  {
    id: 'p6d', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2001', price: 89990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.retro_1, inStock: true, category: 'retro',
  },
  {
    id: 'p6e', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.player_action_1, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // VÉLEZ SARSFIELD (teamId: '7')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p7', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.velez, inStock: true, category: 'titular',
  },
  {
    id: 'p7b', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'away', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_dark_1, inStock: true, category: 'suplente',
  },
  {
    id: 'p7c', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '1994', price: 94990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.retro_2, inStock: true, category: 'retro',
  },
  {
    id: 'p7d', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.fan_2, inStock: true, category: 'fan',
  },
  {
    id: 'p7e', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '2026', price: 104990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.player_action_2, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // DEPORTIVO RIESTRA (teamId: '8')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p8', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'away', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.riestra, inStock: true, category: 'suplente',
  },
  {
    id: 'p8b', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.jersey_dark_2, inStock: true, category: 'titular',
  },
  {
    id: 'p8c', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2015', price: 84990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.retro_3, inStock: true, category: 'retro',
  },
  {
    id: 'p8d', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2026', price: 54990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.player_action_3, inStock: true, category: 'fan',
  },
  {
    id: 'p8e', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2026', price: 94990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.jersey_red_1, inStock: true, category: 'jugador',
  },
];

// Categorías con conteo dinámico
export const categories = [
  { id: 'all',      name: 'Todos',           count: products.length },
  { id: 'titular',  name: 'Remera Titular',  count: products.filter(p => p.category === 'titular').length },
  { id: 'suplente', name: 'Remera Suplente', count: products.filter(p => p.category === 'suplente').length },
  { id: 'retro',    name: 'Retro',           count: products.filter(p => p.category === 'retro').length },
  { id: 'fan',      name: 'Versión Fan',     count: products.filter(p => p.category === 'fan').length },
  { id: 'jugador',  name: 'Versión Jugador', count: products.filter(p => p.category === 'jugador').length },
];
