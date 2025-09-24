
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/chottobheem.AI/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/chottobheem.AI"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 7495, hash: '5d96c5c1e5d29baa5e657f5f585c01ce80945c770c1154a3d1aa9d94865667b3', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 7863, hash: '21f031babddf0c44cc5fa0499e32a18b7f4417b0735b83a63ee38129eb45166e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 22061, hash: '0661b64c3f846a363e94265508733431e05db91f60f891457a5a896f2fbf9a60', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-T5DBTXFY.css': {size: 21, hash: 'JLU5cb5wmn4', text: () => import('./assets-chunks/styles-T5DBTXFY_css.mjs').then(m => m.default)}
  },
};
