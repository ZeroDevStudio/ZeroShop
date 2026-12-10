# ZS XeroShop — Full Website Release 1.0.0

A responsive, white-and-blue website for **ZS XeroShop**. This is a complete static-site release designed to be uploaded to a GitHub repository and deployed with Netlify.

## 1. What's included

- Premium white layout with blue accents and responsive desktop/mobile navigation.
- Animated hero artwork, ticker, scroll progress indicator, and on-scroll section reveals.
- Five original CSS-built website design concepts: Atelier, Forma, Northline, Monogram, and Haven.
- All / Business / Personal filters with a live concept count.
- View-only concept preview dialogs, with keyboard and focus handling.
- Reduced-motion support and a no-JavaScript content fallback.
- Branded favicon and custom 404 page.
- Netlify configuration and security headers.
- Search-engine description and social-sharing metadata.

## 2. Business contact links

These are already connected in the website:

- **Email:** [zshop.webdesign@gmail.com](mailto:zshop.webdesign@gmail.com)
- **TikTok:** [@zshop.zs](https://www.tiktok.com/@zshop.zs)
- **Discord:** [Join the ZShop server](https://discord.gg/rRwFQy3xDY)

To change them later, edit the contact section near the bottom of `index.html`. Update both the visible label and the corresponding `href` value.

## 3. Preview on your computer

1. Extract the ZIP archive.
2. Open the `ZS-XeroShop-Full-Release` folder.
3. Open `index.html` in a modern browser.

No installation, package manager, build tool, or backend is required. Keep the folder structure unchanged so the CSS, JavaScript, and favicon paths continue to work.

## 4. Publish with GitHub + Netlify

### A. Put the files in GitHub

1. Create a new GitHub repository, for example `zs-xeroshop`.
2. Extract this ZIP on your computer.
3. Open the extracted `ZS-XeroShop-Full-Release` folder.
4. Upload **the contents of that folder** to the repository's top level. `index.html` must be in the repository root, not inside another nested folder.
5. Commit the upload to your main branch.

The repository root should look like this:

```text
zs-xeroshop/
├── index.html
├── styles.css
├── script.js
├── 404.html
├── netlify.toml
├── _headers
├── robots.txt
├── LICENSE.txt
├── README.md
├── CHANGELOG.md
├── .gitignore
└── assets/
    └── favicon.svg
```

### B. Connect the repository to Netlify

1. Sign in to Netlify and choose **Add new project** / **Import an existing project**.
2. Select GitHub and authorize access to the repository you just created.
3. Choose the `zs-xeroshop` repository and the `main` branch.
4. Set **Base directory** to blank (repository root).
5. Leave **Build command** blank.
6. Set **Publish directory** to `.` (a single dot, meaning the repository root).
7. Deploy the site.

The included `netlify.toml` already sets the publish directory to `.`. Netlify should therefore detect the static-site configuration automatically. No environment variables are required.

### C. Publish future updates

When you change files and push a new commit to the connected GitHub branch, Netlify will build and publish the updated static site automatically.

## 5. Optional: deploy from the Netlify dashboard without Git

You can also drag the extracted `ZS-XeroShop-Full-Release` folder into Netlify's manual deploy area. Git-based deployment is recommended for this project because it keeps your source code versioned and lets Netlify publish future commits automatically.

## 6. Important project notes

- This release is a **business showcase and inquiry website**, not a payment checkout or customer-account system. It does not collect orders, passwords, or payment information.
- The five website samples are illustrative design concepts, not completed client projects. They are examples to discuss with prospective customers.
- Preview dialogs do not provide source-file downloads. However, no public website can completely prevent screenshots, browser inspection, or manual copying. Keep paid source files private and provide them only under an agreed sale/license.
- The site uses plain HTML, CSS, and JavaScript. Google Fonts are loaded externally for the Manrope and DM Sans typefaces; system-font fallbacks are included if the font service is unavailable.
- The site does not include analytics, ad tracking, cookie banners, or a database.
- Netlify applies the response headers in `_headers`. Other hosts may ignore this file, so their security settings should be configured separately.

## 7. Quick checks before launch

- Open `index.html` locally and test the navigation on desktop and mobile widths.
- Test all five concept previews and each collection filter.
- Click the email, TikTok, and Discord links.
- Confirm that `index.html` is at the repository root before deploying.
- After deployment, open the Netlify URL on both a computer and a phone, and test the custom 404 page by visiting a made-up path.

## Project details

- **Project:** ZS XeroShop
- **Release:** 1.0.0
- **Type:** Static website
- **Stack:** HTML5, CSS3, vanilla JavaScript
- **Build command:** None
- **Netlify publish directory:** `.`
