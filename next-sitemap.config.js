module.exports = {
  siteUrl: 'https://www.arthur-moreira-ramos.com.br',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: [
    '/',
    '/projetos/*',
    '/configuracoes',
    '/thumbnail',
    '/under-development',
    '/changelog',
    '/depoimentos',
    '/404',
    '/500',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/changelog', '/api/'],
      },
    ],
  },
};
