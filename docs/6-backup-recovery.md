# Backup and recovery

## Back up (monthly and before each release)
```bash
git fetch --all
npm run backup          # writes backups/emart-DATE.bundle
```
Copy the bundle somewhere else (e.g. Google Drive). It holds branches your clone has locally, plus remote-tracking branches.
Form submissions are not in Git: export them as CSV from Netlify -> Forms.
Keep the original Netlify download (the pre-CMS site) until the new site has run for a while.

## Roll back
- **Fastest:** Netlify -> Deploys -> pick the last good deploy -> **Publish deploy**.
- **Then fix the source:** on GitHub open the merged release pull request -> **Revert** -> merge that pull request. 
- A single content change: revert its commit on `develop`.
- After reverting a release, revert the revert before releasing the same work again.

## Restore a lost repository
```bash
git clone emart-DATE.bundle Emart-Media
cd Emart-Media
git remote set-url origin https://github.com/OWNER/NEW-REPO.git
git push -u origin --all
```
Check that `main` and `develop` are both present (`git branch -a`).

## If an account is compromised
Change the GitHub password, revoke the OAuth app authorisation, generate a new client secret, update Netlify, and review recent commits.
