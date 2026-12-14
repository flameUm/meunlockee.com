# meunlockee.com
website for my locksmithing business meunlockee
Mobile locksmith serving Bentonville and Northwest Arkansas. [Visit MEunlockee](https://www.meunlockee.com/).

## Website

The static website in `Site/` includes residential, automotive and commercial services, local service areas, contact links, light and dark themes, and privacy and service terms. Cloudflare Pages serves the public site.

## Build and verify

Use Node.js 22 or newer. No dependency installation is needed. Run from the repository root.

```sh
node Source/build.mjs
node Source/check.mjs
```

Edit service and city copy in `Source/content.mjs`, page templates in `Source/build.mjs` and illustrations in `Source/art.mjs`. The files under `Site/assets/` are maintained directly. Keep them in place when rebuilding. Only use public business contact details in `Source/settings.json`. The direct-contact validation in the builder must match any verified replacement.

## Release

Review the generated pages and commit both the source and output. Upload only the contents of `Site/` to the existing Cloudflare Pages project, including `_headers` and the assets folder. A GitHub push alone does not deploy the site.

Keep internal operations, credentials, backups and customer information out of this repository. Third-party font and Bootstrap licenses are included in `Site/assets/`.
