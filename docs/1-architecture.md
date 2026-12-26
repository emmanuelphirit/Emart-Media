# Architecture and migration plan

## What was found (25 December 2026)
- `main` on GitHub holds one file, `index.html` (4 commits, last dated 1 April 2026), with images embedded in it and the headline "Brands Built to Stand Out".
- The supplied Netlify download is a newer, multi-file site ("Designing Tomorrow") with a Netlify Forms enquiry form. It was not in GitHub.
- How that version reached Netlify is unknown. The live site could not be opened from the build environment, so the download is treated as the approved design.

## Structure
| Part | Location |
|---|---|
| Editable content | `src/content/` |
| Uploaded images | `src/uploads/` (published as resized WebP copies) |
| Page templates | `src/index.njk`, `src/work.njk`, `src/_includes/` |
| CSS, JavaScript, fonts, logo | `src/assets/` |
| CMS | `src/admin/` (Decap is bundled in the build, no CDN) |
| Previous April page | `archive/index-2026-04.html` (not published, not used by the current site) |

## Flow
CMS draft -> branch `cms/...` and pull request into `develop` -> Publish merges into `develop` (staging) -> you open a pull request `develop` -> `main` -> production.

A CMS "Publish" therefore updates staging only.

## Migration stages
1. Push `develop` to GitHub.
2. Create a separate staging project on Netlify.
3. Set up sign-in and test editing and the form on staging.
4. You review and approve.
5. Merge into `main` and point production at it.

Details are in `5-deployment.md`.
