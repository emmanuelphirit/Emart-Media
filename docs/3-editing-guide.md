# Editing guide

Open `/admin/` and sign in.

## Draft, preview, publish
1. Open an item and make your change.
2. **Save**. This creates a draft; the website does not change.
3. Preview: the right-hand pane is an approximation. For the real page, wait a few minutes and click **View Preview** (shown once Netlify has built the draft; "Check for Preview" refreshes).
4. Set status to **In review**, then **Ready**.
5. **Publish**. The change goes to the staging site.
6. To put it on the live website, follow "Release to production" in `5-deployment.md`.

Edit one thing at a time and publish it before starting another change to the same item.

## Where to change things
| To change | Open |
|---|---|
| Text on Home, Services (steps and terms), Portfolio, About and Contact | Website pages: main pages |
| A new page (e.g. FAQ) | Website pages: extra |
| Services and prices | Services, packages and prices |
| Phone, WhatsApp, email, location, social links, menu button | Global website settings |

## Images
JPG, PNG or WebP up to 5 MB. Give files clear names before uploading, e.g. `shop-sign-front.jpg`; the media library is a single list.
To replace an image, open the item, choose **Choose different image**, save and publish. Delete old files from **Media** only when nothing uses them.
The logo and social sharing image are not editable in the CMS, to protect the brand; replace them in `src/assets/images/`.

## If a preview or publish does not appear
The build checks content and refuses bad data (duplicate service names, missing price, a missing image). The website stays as it was. Read the message in the Netlify deploy log, fix the item and save again.
