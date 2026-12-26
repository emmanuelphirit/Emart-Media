import { readFileSync } from 'node:fs';
export default () => {
  const settings = JSON.parse(readFileSync(new URL('../content/settings.json', import.meta.url), 'utf8'));
  return { ...settings, url: process.env.SITE_URL || settings.url };
};
