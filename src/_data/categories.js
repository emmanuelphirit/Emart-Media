import { readFileSync } from 'node:fs';
export default () => JSON.parse(readFileSync(new URL('../content/services.json', import.meta.url), 'utf8'))
  .categories.filter((category) => category.visible !== false)
  .map((category) => ({ ...category, services: (category.services || []).filter((service) => service.visible !== false) }));
