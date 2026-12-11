# Satya Prasad | Personal Portfolio

Live website: https://satyaprasad.com

A static portfolio and publication space covering professional experience, ten books, independent projects and practical product-management essays.

## Structure

- `index.html`: portfolio homepage, career timeline, books and carousel
- `assets/css/site.css`: existing visual design, animations and responsive layout
- `assets/css/pages.css`: accessible layouts for supporting pages
- `assets/js/site.js`: homepage interaction logic
- `assets/js/pages.js`: supporting-page theme toggle
- `assets/js/analytics.js`: Google Analytics loader, included on every page
- `about.html`, `projects.html`, `insights.html`: informational pages
- `insights/*.html`: original articles, with illustrative scenarios clearly marked
- `privacy.html`, `terms.html`: data-use disclosures and site terms
- `sitemap.xml`, `robots.txt`, `ads.txt`: discovery and publisher declarations
- `assets/images/`: carousel imagery; HEIC files require conversion to JPEG/WebP for broad browser support

## Analytics and privacy

Google Analytics (`G-K44B9PCZ16`) loads on every page visit. The site no longer displays an analytics consent banner or stores a tracking preference. Microsoft Clarity and Google AdSense scripts are not loaded. The website also requests Google Fonts and Amazon book-cover images; these external resources are described in the privacy policy.

Google AdSense is not currently loaded by the site. If advertising is reintroduced, configure an appropriate certified CMP before serving personalised ads in regions where Google requires it. Review hosting access logs and privacy claims against the actual hosting configuration.

## Deployment and QA

Publish the `main` branch through the configured host. Verify https://satyaprasad.com/ and all sitemap URLs, including images, after each deploy. The GitHub Actions quality workflow performs static validation. The image-conversion workflow converts HEIC carousel assets to JPEG on a macOS runner and commits resulting paths, subject to workflow permissions.

For local testing, use `python3 -m http.server 8000` and open `http://localhost:8000` (opening local files directly may not behave like production).

Checklist: responsive widths, dark/light mode, carousel arrows/pause/keyboard, Google Analytics page loading, external link checks, structured-data validation, mobile speed, Search Console indexing, Bing verification and ads.txt status.

## Contact

satyaprasadwork@gmail.com
