const pages = [
  'index',
  'new-cars/index', 'new-cars/brands', 'new-cars/page/[page]', 'new-cars/[brand]/index', 'new-cars/[brand]/[slug]',
  'used-cars/index', 'used-cars/brands', 'used-cars/page/[page]', 'used-cars/[brand]/index', 'used-cars/[brand]/[slug]',
  'export-services/index', 'export-services/[slug]', 'export-services/faq',
  'export-services/case-studies/index', 'export-services/case-studies/[case]', 'export-services/case-studies/export-process-in-photos',
  'export-services/buying-guide/index', 'export-services/buying-guide/[article]', 'export-services/buying-guide/countries/[country]',
  'export/index', 'export/[slug]',
  'guides/index', 'guides/buying', 'guides/comparisons', 'guides/comparisons/[article]', 'guides/faq',
  'about/index', 'about/company-profile', 'about/team', 'about/certifications', 'about/customer-records', 'about/news/index', 'about/news/[slug]',
  'contact', 'quote', 'quote/thank-you', 'privacy', 'terms',
];

export function spanishRoutes() {
  return {
    name: 'keeyak-spanish-routes',
    hooks: {
      'astro:config:setup': ({injectRoute}) => {
        for (const page of pages) {
          const pattern = '/es/' + page.replace(/(?:^|\/)index$/, '');
          injectRoute({
            pattern,
            entrypoint: new URL('../../src/pages/' + page + '.astro', import.meta.url),
          });
        }
      },
    },
  };
}
