# Sign-in and security

## Options (checked December 2026; verify prices before buying)
| | GitHub backend + Netlify OAuth (configured) | Decap Turbo |
|---|---|---|
| Cost | Free | Free: 1 site, 1 seat, 100 saves a month. Paid: Starter about EUR 6.90, Pro about EUR 24 a month |
| Editor needs | A GitHub account with write access to the repository | A Turbo account, invited by email |
| Invite-only | Yes, through repository collaborators | Yes, through the Turbo dashboard |
| Who holds repository access | Your browser; Netlify relays the sign-in | Decap's hosted service |
| Moving off Netlify | Netlify can still relay sign-in, or run your own OAuth proxy | Independent of the host |

GitHub was chosen: free, no extra company holding access to the repository, no save limit. Choose Turbo if an editor should not need a GitHub account.

## Security implications
- The config requests the `public_repo` scope because the repository is public. The resulting token can write to **all public repositories** that the signed-in account can write to, and is kept in the browser.
- Use two-factor authentication. Sign out on shared computers. Give other editors their own accounts.
- The repository is public, so drafts, pending branches and testimonial notes are visible to anyone. Do not put private information in the CMS.
- The OAuth client secret goes only into Netlify's settings. Never put it in the repository.
- If the repository is made private, change `auth_scope` to `repo` in `src/admin/config.njk`, which grants wider access.
- Netlify Git Gateway is not used.

## Setup
1. GitHub: Settings -> Developer settings -> OAuth Apps -> New OAuth App. Homepage URL: your staging address. Callback URL: `https://api.netlify.com/auth/done`.
2. Copy the Client ID and generate a Client secret.
3. Netlify staging project: Project configuration -> Access & security -> OAuth -> Install provider -> GitHub. Paste both.
4. Netlify environment variable `CMS_SITE_DOMAIN` = the project's main domain, e.g. `emart-staging.netlify.app` (no https://). Redeploy.
5. Open `/admin/` on the staging `develop` address and sign in.
6. To add an editor: repository Settings -> Collaborators. Remove them there to revoke access; also ask them to revoke the app under GitHub -> Settings -> Applications.

## Protect production
Repository Settings -> Rules (or Branches) for `main`: require a pull request, require the `build` status check, block force pushes. 
With only you as administrator leave required approvals at 0 (GitHub does not let you approve your own pull request).
**If you add another editor, require 1 approval**, otherwise they can merge to `main` themselves.
