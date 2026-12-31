const MOVED_ROUTES = {
  '/jornada': '/sobre#jornada',
  '/skills': '/sobre#habilidades',
  '/cursos': '/sobre#cursos',
  '/configuracoes': '/home',
  '/depoimentos': '/home',
  '/under-development': '/home',
  '/projetos/empresa': '/projetos',
  '/projetos/faculdade': '/projetos',
  '/projetos/pessoais': '/projetos',
  '/projects': '/projetos',
  '/projects/empresa': '/projetos',
  '/projects/faculdade': '/projetos',
  '/projects/pessoais': '/projetos',
};

module.exports = {
  compiler: {
    styledComponents: true,
  },
  async redirects() {
    return Object.entries(MOVED_ROUTES).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  webpack: config => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
};
