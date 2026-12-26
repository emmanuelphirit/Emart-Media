# Sign-in and security

The CMS signs in through **Decap Turbo** (backend `turbo-github`, set in `src/admin/config.yml`).

## Why
The GitHub backend with Netlify's sign-in relay was tried first. GitHub authorisation succeeded but the result never reached the CMS, so it was replaced.

## Setup
1. Turbo -> Git connection: install the Turbo GitHub App for `Emart-Media` only.
2. Turbo -> Sites: repo `emmanuelphirit/Emart-Media`, branch `develop`, config path `src/admin/config.yml`, admin URL(s) of every place the CMS runs.
3. Put the Site ID in `turbo_site_id`. It is not a secret.

## Editors and limits
Invite editors in Turbo; they do not need GitHub accounts. The Free plan has 1 site, 1 seat and 100 CMS saves a month.

## Security
- Turbo's service holds the repository access and relays every save. Limit its GitHub App to this repository; remove the app to revoke access.
- Use a strong, unique password.
- The repository is public, so drafts and notes are visible to anyone.

## When the site moves
Add the new admin address to the Turbo site. Change `site_url` in `src/admin/config.yml`.

## Protect production
Repository rules for `main`: require a pull request and the `build` check; block force pushes.
