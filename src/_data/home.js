import { readFileSync } from 'node:fs';
export default () => JSON.parse(readFileSync(new URL('../content/home.json', import.meta.url), 'utf8'));
