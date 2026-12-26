import { readFileSync } from 'node:fs';
export default () => JSON.parse(readFileSync(new URL('../content/settings.json', import.meta.url), 'utf8'));
