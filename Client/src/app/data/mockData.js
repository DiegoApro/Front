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

// Nota: los productos p1-p8 (titulares/principales) usan imágenes PNG locales
// importadas directamente en ProductCard.jsx — su imageUrl es ignorado.
// El resto de los productos usa URLs de Unsplash (se cargan desde internet).
const IMG = {
  // ── ARGENTINOS JUNIORS ──────────────────────────────────────────────────────
  // p1  → titular  → imagen local (image-9.png), imageUrl ignorado en ProductCard
  // p1b → suplente → camiseta blanca/clara genérica
  argentinos_suplente: 'https://bichostore.com.ar/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-10-at-12.58.25-5-768x768.webp',
  // p1c → retro    → camiseta retro/coleccionable
  argentinos_retro:    'https://bichostore.com.ar/wp-content/uploads/2024/09/U33AJ03212_7272_00-768x768.webp',
  // p1d → fan      → camiseta versión fan/tribuna
  argentinos_fan:      'https://bichostore.com.ar/wp-content/uploads/2025/06/WhatsApp-Image-2025-07-07-at-16.16.29-768x768.webp',
  // p1e → jugador  → jugador en acción con camiseta
  argentinos_jugador:  'https://bichostore.com.ar/wp-content/uploads/2025/09/U33AJ03912_444_00-768x768.webp',

  // ── BARRACAS CENTRAL ────────────────────────────────────────────────────────
  // p2  → suplente → imagen local (image-10.png), imageUrl ignorado en ProductCard
  // p2b → titular  → camiseta roja/colorida
  barracas_titular:    'https://www.camisetasstore.com/webp/2025/CAMISETA-DE-FUTBOL-Barracas-Central-2024-2025---PRIMERA-550.webp',
  // p2c → retro    → camiseta retro
  barracas_retro:      'https://acdn-us.mitiendanube.com/stores/384/008/products/photoroom-20230824_1901571-c12899239719dc3fec16929659823729-1024-1024.webp',
  // p2d → fan      → camiseta versión fan (SIN STOCK)
  barracas_fan:        'https://acdn-us.mitiendanube.com/stores/384/008/products/1000722438-17f0881d65861a089b17471379955741-1024-1024.webp',
  // p2e → jugador  → jugador con camiseta en cancha
  barracas_jugador:    'https://acdn-us.mitiendanube.com/stores/384/008/products/405587-d64009f6f88d45a0cd17695976460762-1024-1024.webp',

  // ── BOCA JUNIORS ────────────────────────────────────────────────────────────
  // p3  → titular  → imagen local (image-11.png), imageUrl ignorado en ProductCard
  // p3b → suplente → camiseta blanca/alternativa
  boca_suplente:       'https://bocashop.vtexassets.com/arquivos/ids/170660-1200-auto?v=638629184380500000&width=1200&height=auto&aspect=true',
  // p3c → retro    → camiseta retro
  boca_retro:          'https://bocashop.vtexassets.com/arquivos/ids/170421-1600-auto?v=638592555568830000&width=1600&height=auto&aspect=true',
  // p3d → fan      → camiseta oscura/azul versión fan
  boca_fan:            'https://bocashop.vtexassets.com/arquivos/ids/176757-500-auto?v=639154352562700000&width=500&height=auto&aspect=true',
  // p3e → jugador  → jugador en acción
  boca_jugador:        'https://bocashop.vtexassets.com/arquivos/ids/170421-1200-auto?v=638592555568830000&width=1200&height=auto&aspect=true',

  // ── HURACÁN ─────────────────────────────────────────────────────────────────
  // p4  → retro    → imagen local (image-12.png), imageUrl ignorado en ProductCard
  // p4b → titular  → camiseta roja titular
  huracan_titular:     'https://tienda.cahuracan.com/archivos/productos/17775828209699_K2372H1GW-KA00B-1.jpg',
  // p4c → suplente → camiseta blanca/alternativa
  huracan_suplente:    'https://tienda.cahuracan.com/archivos/productos/17734169583336_ALTERNATIVA%20CON%20JELUZ.jpg',
  // p4d → fan      → jugador en acción versión fan
  huracan_fan:         'https://tienda.cahuracan.com/archivos/productos/17786938971710_pre%201.jpeg',
  // p4e → jugador  → camiseta oscura versión jugador (SIN STOCK)
  huracan_jugador:     'https://tienda.cahuracan.com/archivos/productos/17424845692463_ROJA%20CON%20JELUZ%20(1).jpg',

  // ── RIVER PLATE ─────────────────────────────────────────────────────────────
  // p5  → jugador  → imagen local (image-13.png), imageUrl ignorado en ProductCard
  // p5b → titular  → camiseta blanca titular
  river_titular:       'https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/e34f50d1a02644d9b32507406030d335_9366/Camiseta_Titular_River_Plate_25-26_Version_Jugador_Blanco_KL0375_01_laydown.jpg',
  // p5c → suplente → camiseta oscura alternativa
  river_suplente:      'https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/5b985f73c68d4aa2961cd8eb2a1551e7_9366/Camiseta_Tercer_Uniforme_River_Plate_2026_Manga_larga_Version_Jugador_Violeta_KM4569_01_laydown.jpg',
  // p5d → retro    → camiseta retro/coleccionable
  river_retro:         'https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/3b02411c68e7423da85f8aa724bc5fc2_9366/Camiseta_River_Plate_125_Aniversario_Blanco_KC1575_21_model.jpg',
  // p5e → fan      → jugador en acción versión fan
  river_fan:           'https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/e0444919bde9402e8ae425b1ce2964ee_9366/Camiseta_Pre_Partido_de_River_Plate_25-26_Blanco_JP1919_01_laydown.jpg',

  // ── SAN LORENZO ─────────────────────────────────────────────────────────────
  // p6  → fan      → imagen local (image-14.png), imageUrl ignorado en ProductCard
  // p6b → titular  → camiseta roja titular
  sanlorenzo_titular:  'https://caslaar.vtexassets.com/arquivos/ids/190578-1200-1200?v=639087009835330000&width=1200&height=1200&aspect=true',
  // p6c → suplente → camiseta blanca alternativa
  sanlorenzo_suplente: 'https://caslaar.vtexassets.com/arquivos/ids/190476-1200-1200?v=639087010404700000&width=1200&height=1200&aspect=true',
  // p6d → retro    → camiseta retro
  sanlorenzo_retro:    'https://cuandomiresparaeltablon.com/wp-content/uploads/2024/11/Camiseta-Retro-1996-97-SAN-LORENZO-1.jpg',
  // p6e → jugador  → jugador en acción con camiseta
  sanlorenzo_jugador:  'https://caslaar.vtexassets.com/arquivos/ids/190578-1200-1200?v=639087009835330000&width=1200&height=1200&aspect=true',

  // ── VÉLEZ SARSFIELD ─────────────────────────────────────────────────────────
  // p7  → titular  → imagen local (image-15.png), imageUrl ignorado en ProductCard
  // p7b → suplente → camiseta oscura/azul alternativa
  velez_suplente:      'https://acdn-us.mitiendanube.com/stores/268/104/products/camiseta-away-2026-01-8df035c5484edd711e17691123125956-1024-1024.webp',
  // p7c → retro    → camiseta retro
  velez_retro:         'https://acdn-us.mitiendanube.com/stores/268/104/products/home2025-kids-escudo-nuevo-01-a17d307ef95de03c5b17535686879683-1024-1024.webp',
  // p7d → fan      → camiseta versión fan
  velez_fan:           'https://acdn-us.mitiendanube.com/stores/268/104/products/remera-wisp-azul-francia-01-67d564bbfaeb6a9b6317697213941100-1024-1024.webp',
  // p7e → jugador  → jugador con camiseta en cancha
  velez_jugador:       'https://acdn-us.mitiendanube.com/stores/268/104/products/camiseta-italiana-01-72f7fd31333c67697c17734360916498-1024-1024.webp',

  // ── DEPORTIVO RIESTRA ───────────────────────────────────────────────────────
  // p8  → suplente → imagen local (image-8.png), imageUrl ignorado en ProductCard
  // p8b → titular  → camiseta oscura titular
  riestra_titular:     'https://acdn-us.mitiendanube.com/stores/001/613/085/products/20260210_135836-dcafce3bdc14336b3d17707481155569-1024-1024.webp',
  // p8c → retro    → camiseta retro
  riestra_retro:       'https://acdn-us.mitiendanube.com/stores/001/613/085/products/20260504_152332-8736b8657380f57e3217779204878037-1024-1024.webp',
  // p8d → fan      → jugador en acción versión fan
  riestra_fan:         'https://acdn-us.mitiendanube.com/stores/001/613/085/products/20260429_140119-3e58614a85a36cebe717774860840175-1024-1024.webp',
  // p8e → jugador  → camiseta roja versión jugador
  riestra_jugador:     'https://acdn-us.mitiendanube.com/stores/001/613/085/products/20260210_135836-dcafce3bdc14336b3d17707481155569-1024-1024.webp',
};

export const products = [
  // ─────────────────────────────────────────────────────────────────
  // ARGENTINOS JUNIORS (teamId: '1')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p1', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-9.png)
    inStock: true, category: 'titular',
  },
  {
    id: 'p1b', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'away', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.argentinos_suplente, inStock: true, category: 'suplente',
  },
  {
    id: 'p1c', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2006', price: 89990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.argentinos_retro, inStock: true, category: 'retro',
  },
  {
    id: 'p1d', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.argentinos_fan, inStock: true, category: 'fan',
  },
  {
    id: 'p1e', teamId: '1', teamName: 'Argentinos Juniors',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.argentinos_jugador, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // BARRACAS CENTRAL (teamId: '2')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p2', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-10.png)
    inStock: true, category: 'suplente',
  },
  {
    id: 'p2b', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.barracas_titular, inStock: true, category: 'titular',
  },
  {
    id: 'p2c', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2010', price: 84990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.barracas_retro, inStock: true, category: 'retro',
  },
  {
    id: 'p2d', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.barracas_fan, inStock: false, category: 'fan',
  },
  {
    id: 'p2e', teamId: '2', teamName: 'Barracas Central',
    type: 'local', season: '2026', price: 99990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.barracas_jugador, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // BOCA JUNIORS (teamId: '3')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p3', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2026', price: 84990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-11.png)
    inStock: true, category: 'titular',
  },
  {
    id: 'p3b', teamId: '3', teamName: 'Boca Juniors',
    type: 'away', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.boca_suplente, inStock: true, category: 'suplente',
  },
  {
    id: 'p3c', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2000', price: 94990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.boca_retro, inStock: true, category: 'retro',
  },
  {
    id: 'p3d', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2026', price: 64990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.boca_fan, inStock: true, category: 'fan',
  },
  {
    id: 'p3e', teamId: '3', teamName: 'Boca Juniors',
    type: 'local', season: '2026', price: 109990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.boca_jugador, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // HURACÁN (teamId: '4')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p4', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '1994', price: 89990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-12.png)
    inStock: true, category: 'retro',
  },
  {
    id: 'p4b', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.huracan_titular, inStock: true, category: 'titular',
  },
  {
    id: 'p4c', teamId: '4', teamName: 'Huracán',
    type: 'away', season: '2026', price: 74990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.huracan_suplente, inStock: true, category: 'suplente',
  },
  {
    id: 'p4d', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.huracan_fan, inStock: true, category: 'fan',
  },
  {
    id: 'p4e', teamId: '4', teamName: 'Huracán',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.huracan_jugador, inStock: false, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // RIVER PLATE (teamId: '5')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p5', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-13.png)
    inStock: true, category: 'jugador',
  },
  {
    id: 'p5b', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '2026', price: 84990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.river_titular, inStock: true, category: 'titular',
  },
  {
    id: 'p5c', teamId: '5', teamName: 'River Plate',
    type: 'away', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.river_suplente, inStock: true, category: 'suplente',
  },
  {
    id: 'p5d', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '1986', price: 99990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.river_retro, inStock: true, category: 'retro',
  },
  {
    id: 'p5e', teamId: '5', teamName: 'River Plate',
    type: 'local', season: '2026', price: 64990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.river_fan, inStock: true, category: 'fan',
  },

  // ─────────────────────────────────────────────────────────────────
  // SAN LORENZO (teamId: '6')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p6', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-14.png)
    inStock: true, category: 'fan',
  },
  {
    id: 'p6b', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.sanlorenzo_titular, inStock: true, category: 'titular',
  },
  {
    id: 'p6c', teamId: '6', teamName: 'San Lorenzo',
    type: 'away', season: '2026', price: 74990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.sanlorenzo_suplente, inStock: true, category: 'suplente',
  },
  {
    id: 'p6d', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2001', price: 89990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.sanlorenzo_retro, inStock: true, category: 'retro',
  },
  {
    id: 'p6e', teamId: '6', teamName: 'San Lorenzo',
    type: 'local', season: '2026', price: 99990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.sanlorenzo_jugador, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // VÉLEZ SARSFIELD (teamId: '7')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p7', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '2026', price: 79990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-15.png)
    inStock: true, category: 'titular',
  },
  {
    id: 'p7b', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'away', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.velez_suplente, inStock: true, category: 'suplente',
  },
  {
    id: 'p7c', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '1994', price: 94990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.velez_retro, inStock: true, category: 'retro',
  },
  {
    id: 'p7d', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '2026', price: 59990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.velez_fan, inStock: true, category: 'fan',
  },
  {
    id: 'p7e', teamId: '7', teamName: 'Vélez Sarsfield',
    type: 'local', season: '2026', price: 104990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.velez_jugador, inStock: true, category: 'jugador',
  },

  // ─────────────────────────────────────────────────────────────────
  // DEPORTIVO RIESTRA (teamId: '8')
  // ─────────────────────────────────────────────────────────────────
  {
    id: 'p8', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'away', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: '', // imagen local en ProductCard (image-8.png)
    inStock: true, category: 'suplente',
  },
  {
    id: 'p8b', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2026', price: 74990,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: IMG.riestra_titular, inStock: true, category: 'titular',
  },
  {
    id: 'p8c', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2015', price: 84990,
    sizes: ['M', 'L', 'XL'],
    imageUrl: IMG.riestra_retro, inStock: true, category: 'retro',
  },
  {
    id: 'p8d', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2026', price: 54990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    imageUrl: IMG.riestra_fan, inStock: true, category: 'fan',
  },
  {
    id: 'p8e', teamId: '8', teamName: 'Deportivo Riestra',
    type: 'local', season: '2026', price: 94990,
    sizes: ['S', 'M', 'L'],
    imageUrl: IMG.riestra_jugador, inStock: true, category: 'jugador',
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
