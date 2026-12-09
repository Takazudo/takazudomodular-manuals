// Only the documentation Worker, not the main synthesizer manual viewer.
export default {
  worker: {
    name: 'zmanuals-doc',
    compatibilityDate: '2024-12-01',
    domains: ['doc-manuals.takazudomodular.com'],
    workersDev: true,
    previewUrls: true,
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
};
