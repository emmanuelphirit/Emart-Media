const context = process.env.CONTEXT;
export default {
  formMode: process.env.FORM_MODE === 'none' ? 'none' : 'netlify',
  noindex: process.env.NOINDEX === '1' || Boolean(context && context !== 'production'),
  repo: process.env.CMS_REPO || 'emmanuelphirit/Emart-Media',
  branch: process.env.CMS_BRANCH || 'develop',
  siteDomain: process.env.CMS_SITE_DOMAIN || '',
  year: Math.max(2026, new Date().getFullYear()),
};
