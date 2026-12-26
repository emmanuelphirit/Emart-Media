# Testing report (26 December 2026)

Tested locally with Chromium, the local CMS proxy and a simulated form server.

## Passed
| Test | Result |
|---|---|
| Home page against the supplied Netlify download, 1440 px and 390 px | Pixel-identical; enquiry field names, values and prices identical |
| Clean clone, `npm ci`, build | Succeeds; output matches |
| Form validation; simulated success and server failure | Correct messages; posted fields as expected |
| `FORM_MODE=none`, preview noindex | Netlify attributes and Send button removed; noindex added |
| Missing price | Build stops with a clear message |
| Drafts and items without permission | Not published |
| Script and template syntax typed into content | Shown as text, not run |
| CMS: all six areas open | Yes |
| CMS: save draft | Goes to a `cms/` branch; `develop` unchanged |
| CMS: new project with image upload, Ready, Publish | Merged into `develop`; page built |

## Not tested (do these on staging)
- GitHub sign-in and the OAuth setup.
- CMS behaviour against real GitHub (pull requests, branch rules).
- Netlify builds, deploy previews and the View Preview button.
- **The form has not received a real submission, and no notification email has been tested. Do not treat it as working yet.**
- cPanel or VPS upload, including `.htaccess`.
- WhatsApp and email hand-off on a real phone; Safari, Firefox; screen readers.
- Drag reordering and deleting services in the CMS interface.
- The GitHub Actions build check.

## Incomplete or limited
- No replacement form handler for non-Netlify hosting (proposal in `5-deployment.md`).
- Releasing to production is a manual pull request.
- cPanel deployment is manual.
- CMS preview panes are approximations; the home preview shows only some sections and settings have none.
- The media library has no folders.
- Logo and sharing image are changed in code, not the CMS.
- Services, packages and prices are one screen, so that each price is entered once.
- `npm audit` reports 8 high-severity findings, all from one old library (`trim`) inside the Decap editor packages. The public pages do not load it. The flaw is a slow-processing (denial of service) issue. Re-check when updating Decap.
- `.npmrc` sets `legacy-peer-deps` because Decap's own dependencies disagree about React versions.
