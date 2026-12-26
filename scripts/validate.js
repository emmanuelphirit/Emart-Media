import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';

const errors = [];
const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
const { categories } = read('src/content/services.json');
const settings = read('src/content/settings.json');
read('src/content/home.json');

const anchors = new Set(['main', 'services', 'process', 'terms', 'about', 'work', 'order']);
const names = new Set(['Custom Quotation']);
for (const category of categories) {
  if (!/^[a-z0-9-]+$/.test(category.anchor)) errors.push(`Category "${category.title}": the link name may only use a-z, 0-9 and hyphens.`);
  if (anchors.has(category.anchor)) errors.push(`The link name "${category.anchor}" is already used.`);
  anchors.add(category.anchor);
  for (const service of category.services || []) {
    if (names.has(service.name)) errors.push(`Two services are called "${service.name}". Names must be unique.`);
    names.add(service.name);
    if (service.price_type !== 'quote' && !(Number(service.amount) > 0)) errors.push(`"${service.name}" needs an amount above 0, or set its price type to Custom quote.`);
  }
}
if (!/^https:\/\/[^/]+$/.test(settings.url)) errors.push('Website address must start with https:// and have no slash at the end.');
if (!existsSync(path.join('src/assets/images', 'emart-logo.webp'))) errors.push('The logo file is missing.');

for (const file of readdirSync('src/content/pages')) {
  if (/^(services|portfolio|about|contact|admin)\.md$/.test(file)) errors.push(`The extra page "${file}" uses the address of a main page. Give it another title.`);
}

if (errors.length) {
  console.error('Content problems:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('Content checks passed.');
