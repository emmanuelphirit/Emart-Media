# Hosting and deployment

## Do not do this yet
Do not connect the **existing** Netlify project to GitHub, and do not push to or redeploy `main`, until approval. `main` currently holds the old April page, so a build from it could replace your live site.
First check in the existing project (Deploys, and Project configuration -> Build & deploy) whether it is already linked to the repository. If it is, choose **Lock publishing** on the current deploy before doing anything else.

## Testing on GitHub Pages
Address: https://emmanuelphirit.github.io/Emart-Media/ (rebuilds on every push to `develop`).
1. Repository Settings -> Pages -> Source: **GitHub Actions**. This replaces what Pages serves now.
2. Settings -> Environments -> github-pages -> Deployment branches: add `develop`.
3. Actions -> Test site on GitHub Pages -> Run workflow (branch `develop`).

The enquiry form cannot send on Pages; WhatsApp and email remain. The CMS at `/admin/` also needs the GitHub provider installed on a Netlify project (the existing one works; it needs no deploy).

## 1. Push the development branch
With the supplied `emart-develop.bundle`:
```bash
git clone https://github.com/emmanuelphirit/Emart-Media.git
cd Emart-Media
git fetch /path/to/emart-develop.bundle develop:develop
git push -u origin develop
```

## 2. Staging project
1. Netlify: Add new project -> Import from GitHub -> this repository. Name it e.g. `emart-staging`. Production branch: `main`.
2. Project configuration -> Build & deploy -> Branches and deploy contexts: add branch deploy `develop`; keep Deploy Previews on.
3. Forms -> **Enable form detection**, then redeploy `develop`.
4. Set up sign-in (`2-authentication.md`).
5. Staging address: `https://develop--emart-staging.netlify.app`. Preview and branch builds are marked noindex.

The first build of `main` on staging shows the old page; that is expected.

## 3. Test the form
Submit on the `develop` address with real test details. Confirm it appears under Forms, then add an email notification (Forms -> Form notifications) to emartdigitalmedia@gmail.com, submit again and confirm the email arrives. Check spam.

## Release to production
1. GitHub: new pull request, base `main`, compare `develop`.
2. Wait for the `build` check, open the deploy preview, check prices, contacts and the form.
3. Merge.

**First release only:** after merging, link the existing Netlify project to the repository (branch `main`; `netlify.toml` sets the rest), enable form detection and the email notification there, then send a real test enquiry. Netlify environment variables are per project: set `CMS_SITE_DOMAIN` and install the OAuth provider on whichever project serves `/admin/`.

After a release do not squash-merge `develop` into `main`; use a normal merge so the branches stay aligned.

Netlify credit plans: preview and branch deploys are free; each production deploy costs 15 credits (the free plan has 300 a month, shared by your projects).

## Settings (environment variables)
| Name | Default | Use |
|---|---|---|
| `CMS_BRANCH` | `develop` | Branch the CMS publishes to |
| `CMS_SITE_DOMAIN` | empty | Netlify domain used for sign-in |
| `CMS_REPO` | `emmanuelphirit/Emart-Media` | Repository |
| `FORM_MODE` | `netlify` | `none` for hosts without Netlify Forms |
| `NOINDEX` | empty | `1` to hide a non-Netlify staging copy from search engines |

## Moving to cPanel
1. `npm ci`, then `FORM_MODE=none CMS_SITE_DOMAIN=emart-staging.netlify.app npm run build`
2. Upload the **contents** of `_site/` to `public_html`, including `.htaccess`. Back up what is there first.
3. Enable SSL, then change the website address in Global website settings.
4. CMS publishing does not update cPanel by itself: rebuild and upload, or add an FTPS deploy step to GitHub Actions with credentials held in GitHub Secrets.

## VPS
Build as above and serve `_site/` with nginx or Caddy over HTTPS (`root /var/www/emart; index index.html;`). Add headers for `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy`, and `charset utf-8`.

## Forms away from Netlify
`FORM_MODE=none` removes the Send button and keeps WhatsApp and email, which need no server but rely on the visitor pressing send.

To restore direct sending (not built):
| Option | Cost | Needs |
|---|---|---|
| Small PHP handler on cPanel (recommended) | Included in hosting | A mailbox and SMTP details, SPF/DKIM on your domain, secrets outside `public_html` |
| Hosted form service | Often a free tier; check current limits | An account; enquiry data passes through them |

Either needs server-side validation, a honeypot, rate limiting and preferably Cloudflare Turnstile.
