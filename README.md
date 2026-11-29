# Abhii Web Designer

A lightweight static website for GitHub Pages. It uses plain HTML, CSS and JavaScript; there is no build step, backend, or form database.

## Preview locally

From this directory, run `python -m http.server 8000` and open `http://localhost:8000`.

## Before publishing

1. The business WhatsApp number is configured in `script.js`. Update `BUSINESS_WHATSAPP_NUMBER` there and the WhatsApp links in `index.html` if your number changes.
2. The canonical, Open Graph, structured-data, sitemap and robots URLs are configured for `https://a242465418-commits.github.io/WEB500/`. Update them together if the public URL changes.
3. In Google Search Console, verify the production property using the verification method Google provides, then submit `https://a242465418-commits.github.io/WEB500/sitemap.xml`. No ranking outcome is guaranteed.
4. In GitHub, enable Pages for the chosen repository/branch. Review the site and configuration before publishing; repository settings have not been changed and this project has not been deployed.

For a GitHub Pages project site, this repository serves `robots.txt` under `/WEB500/`; crawlers conventionally look for robots rules at the host root (`/robots.txt`). If you control a user-site repository at the same host, place the appropriate project-path rules there. Otherwise, submit the sitemap directly in Search Console; the project-site robots file cannot configure the host root.

The enquiry form is entirely frontend-only: it does not transmit or store personal information. A valid enquiry opens a prefilled WhatsApp message for the visitor to review and send.

## Included

- Responsive, accessible one-page service website and custom laptop SVG, PNG and ICO favicons.
- Search metadata, JSON-LD service data, `robots.txt`, and `sitemap.xml`.
- CSS-built portfolio demo concepts, clearly marked as demos.

The favicon URLs have a version query to help refresh browser caches when the icon files are updated. Increment the version in `index.html` when replacing the icons.
