# Satya Prasad | Personal Portfolio

Live website: https://satyaprasad.com

A static portfolio and publication space covering professional experience, ten books, independent projects and practical product-management essays.

## Structure

- `index.html`: portfolio homepage, career timeline, books and carousel
- `assets/css/site.css`: existing visual design, animations and responsive layout
- `assets/css/pages.css`: accessible layouts for supporting pages
- `assets/js/site.js`: homepage interaction logic
- `assets/js/pages.js`: supporting-page theme toggle
- `assets/js/analytics.js`: Google Analytics, Microsoft Clarity and Google AdSense loaders
- `about.html`, `projects.html`, `insights.html`, `stories.html`: informational and publication pages
- `story.html`: shared story-series and episode reader template
- `assets/js/stories-data.js`: the story library; add published series and episode content here
- `assets/js/stories.js`: story-card pagination and the shared episode reader
- `insights/*.html`: original articles, with illustrative scenarios clearly marked
- `privacy.html`, `terms.html`: data-use disclosures and site terms
- `sitemap.xml`, `robots.txt`, `ads.txt`: discovery and publisher declarations
- `.htaccess`: Apache/LiteSpeed HTTPS and canonical-host redirects, security headers and compression when supported
- `assets/images/`: carousel imagery; HEIC files require conversion to JPEG/WebP for broad browser support

## Analytics and privacy

Google Analytics (`G-K44B9PCZ16`), Microsoft Clarity (`yz9non0rsk`) and Google AdSense (`ca-pub-7937216909291905`) load on every page visit. The site does not display an analytics choice banner or store a tracking preference. The website also requests Google Fonts and Amazon book-cover images; these external resources are described in the privacy policy.

Google requires publishers to use a Google-certified CMP integrated with the IAB TCF when serving personalised ads to users in the EEA, UK and Switzerland. Cookie or identifier consent can also be required for non-personalised ads where local law requires it. This site does not include a CMP, so check AdSense regional ad-serving requirements before relying on personalised ads. Microsoft Clarity uses limited, no-cookie tracking in regions where its consent mode is enabled until it receives a valid consent signal. Review hosting access logs and privacy claims against the actual hosting configuration. See [Google's AdSense consent requirements](https://support.google.com/adsense/answer/13554116?hl=en), [Google's ad types and consent notes](https://support.google.com/adsense/answer/9007336/personalised-and-non-personalised-ads), and [Microsoft Clarity Consent Mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode).

## Deployment and QA

Publish the `main` branch through the configured host. Verify https://satyaprasad.com/ and all sitemap URLs, including images, after each deploy. The GitHub Actions quality workflow performs static validation. The image-conversion workflow converts HEIC carousel assets to JPEG on a macOS runner and commits resulting paths, subject to workflow permissions.

For local testing, use `python3 -m http.server 8000` and open `http://localhost:8000` (opening local files directly may not behave like production).

Checklist: responsive widths, dark/light mode, carousel arrows/pause/keyboard, Google Analytics/Clarity/AdSense loading, external link checks, structured-data validation, mobile speed, Search Console indexing, Bing verification, ads.txt status and regional CMP configuration.

## Contact

satyaprasadwork@gmail.com


## Adding a story series

Add an object to `window.STORY_LIBRARY` in `assets/js/stories-data.js`. Give it a lowercase, hyphenated `slug`, `title`, `summary`, optional `genre` and `coverLabel`, and a `published: true` flag. Add each installment under `episodes` with its own `slug`, `title`, `summary`, optional `readingMinutes`, and `content` blocks. Content blocks use `type: "paragraph"`, `"heading"` or `"quote"` and a `text` value. The Stories page lays out three cards per row on desktop and shows nine series per page. Every series and episode uses the same `story.html` template.
