const context = process.env.CONTEXT;
export default {
  formMode: process.env.FORM_MODE === 'none' ? 'none' : 'netlify',
  noindex: process.env.NOINDEX === '1' || Boolean(context && context !== 'production'),
  year: Math.max(2026, new Date().getFullYear()),
};
