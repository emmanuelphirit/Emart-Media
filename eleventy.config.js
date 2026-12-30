import path from 'node:path';
import { HtmlBasePlugin } from '@11ty/eleventy';
import Image from '@11ty/eleventy-img';
import markdownIt from 'markdown-it';

const money = (amount) => 'K' + Number(amount).toLocaleString('en-US');
const escape = (text) => String(text ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const byOrder = (a, b) => (a.data.order ?? 100) - (b.data.order ?? 100) || b.date - a.date;

async function picture(source, alt, sizes = '(max-width: 760px) 100vw, 50vw') {
  const file = path.join('src/uploads', path.basename(source));
  const stats = await Image(file, {
    widths: [480, 960, 1600], formats: ['webp'], sharpOptions: { animated: true },
    outputDir: '_site/assets/img/', urlPath: '/assets/img/',
  });
  return Image.generateHTML(stats, { alt: alt || '', sizes, loading: 'lazy', decoding: 'async' });
}

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.setLibrary('md', markdownIt({ html: false, linkify: true }));
  config.addPassthroughCopy('src/assets');
  config.addPassthroughCopy({ 'src/static': '.' });
  config.addPassthroughCopy('src/admin/index.html');
  config.addPassthroughCopy('src/admin/config.yml');
  config.addPassthroughCopy('src/admin/preview.js');
  config.addPassthroughCopy({ 'node_modules/decap-cms/dist/*decap-cms.js': 'admin/vendor' });
  // Unpublished entries, and client work without permission, are left out of the build entirely.
  config.addPreprocessor('unpublished', 'md', (data) => {
    const needsPermission = /\/content\/(portfolio|testimonials)\//.test(data.page.inputPath);
    if (data.published !== true || (needsPermission && data.permission !== true)) return false;
  });
  config.addWatchTarget('src/content/');

  config.addFilter('price', (service) => {
    if (service.price_type === 'quote') return 'Custom quote';
    if (service.price_type === 'monthly') return `${money(service.amount)} per month`;
    return (service.price_type === 'from' ? 'from ' : '') + money(service.amount);
  });
  config.addFilter('digits', (value) => String(value).replace(/\D/g, ''));
  config.addFilter('bare', (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, ''));
  config.addFilter('safeurl', (url) => (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(url || '') ? url : '#'));
  config.addFilter('featured', (items) => {
    const featured = items.filter((item) => item.data.featured);
    return (featured.length ? featured : items).slice(0, 3);
  });
  config.addFilter('years', (items) => [...new Set(items.map((item) => item.date.getFullYear()))].sort((a, b) => b - a));
  config.addFilter('jsonld', (s) => JSON.stringify({
    '@context': 'https://schema.org', '@type': 'ProfessionalService',
    name: s.name, slogan: s.tagline, url: `${s.url}/`,
    logo: `${s.url}/assets/images/emart-logo-original.png`, image: `${s.url}/assets/images/social-share.png`,
    email: s.email, telephone: (s.phones[0] || '').replace(/\s/g, ''),
    address: { '@type': 'PostalAddress', addressLocality: s.locality, addressCountry: s.country_code },
    areaServed: { '@type': 'Country', name: s.country },
    sameAs: (s.social || []).map((item) => item.url),
  }, null, 2).replace(/</g, '\\u003c'));
  config.addAsyncShortcode('picture', picture);
  config.addShortcode('mailLink', (email) => `<a href="mailto:${escape(email)}">${escape(email)}</a>`);

  config.addCollection('portfolio', (api) => api.getFilteredByGlob('src/content/portfolio/*.md').sort(byOrder));
  config.addCollection('testimonials', (api) => api.getFilteredByGlob('src/content/testimonials/*.md').sort(byOrder));
  config.addCollection('sitePages', (api) => api.getFilteredByGlob('src/content/pages/*.md'));

  return { pathPrefix: process.env.PATH_PREFIX || '/', dir: { input: 'src', includes: '_includes', data: '_data', output: '_site' }, markdownTemplateEngine: false, htmlTemplateEngine: 'njk' };
}
