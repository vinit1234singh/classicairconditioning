
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/services"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/booking"
  },
  {
    "renderMode": 2,
    "route": "/ac-repair-hajipur"
  },
  {
    "renderMode": 2,
    "route": "/ac-service-hajipur"
  },
  {
    "renderMode": 2,
    "route": "/ac-installation-hajipur"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 1246, hash: '5077ab87a92fb814908502754e43370440f8e36ba400e49a22c0341df2852963', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1759, hash: '9435f30d0d530e5de4444dfad4e03d5cfd108b1e67cf75da146bdfc794a797cd', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 6528, hash: '8f7d5db7eb77dd56c5e76f17fb77011ccbfce9673633119e348235bc903c2981', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'services/index.html': {size: 8763, hash: '909755ee66d16f62a9a38465a02ca7cb44b2776286d6083a974a7e5d1a765179', text: () => import('./assets-chunks/services_index_html.mjs').then(m => m.default)},
    'booking/index.html': {size: 10934, hash: '0cdd109407adc8bbce1ef09fe88d985ebd637ce68eff87fd5fdcc6513114fcc3', text: () => import('./assets-chunks/booking_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 4947, hash: '2635bac2ee093d1f440b62ab4ce90b86685c50e947b68096c3f9d9e9fcfedc94', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'ac-installation-hajipur/index.html': {size: 5426, hash: '6221c87a1ed4ce67ae27ded40e3ee1e3449892ba382551aaa55414823d8d4ebb', text: () => import('./assets-chunks/ac-installation-hajipur_index_html.mjs').then(m => m.default)},
    'ac-service-hajipur/index.html': {size: 5416, hash: '1fa491f02648bbb83bd1b0521f215b3533975c4f34ee434db7b713cd09c028e8', text: () => import('./assets-chunks/ac-service-hajipur_index_html.mjs').then(m => m.default)},
    'ac-repair-hajipur/index.html': {size: 5413, hash: '2136830663a3fd9b30f0d1731602722f79dc93c652e55acd36310f003a6bdb83', text: () => import('./assets-chunks/ac-repair-hajipur_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 9985, hash: 'fe445ac0e80f51d9c6ac74ba8f778ad47dfaef133f412d3107b253cc0de78097', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
