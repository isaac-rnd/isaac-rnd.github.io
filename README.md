# Isaac A

[Portfolio](https://rndisaac.com/) · [Public résumé](https://rndisaac.com/Isaac-A-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/rndisaac/)

I build tools for AI coding agents and work on roadworks detection for a leading German automotive OEM through msg global solutions.

## Engineering notes

- [An invoice that was one cent short](work/agent-registry.html) shows why a coding agent needs the original rounding rule when a test fixture contains the same bug as the code.
- [Roadworks detection](work/roadworks.html) covers map-side spatial matching, direction of travel and a race between Flink cleanup and result delivery.
- [Pothole detection](work/pothole-detection.html) compares a road photograph with the detector output and links to our [July 2023 paper](https://tijer.org/tijer/viewpaperforall.php?paper=TIJERA001034).
- [Predictive maintenance](work/predictive-maintenance.html) separates machine learning classification from language model report generation.
- [Standing Rule](work/standing-rule.html) compares coding agents with and without explicit links to business rules.

## Development

Run `npm ci` and `npm run dev` to preview at [localhost:3000](http://localhost:3000). Any static server can also serve the repository root. Run `npm test` with Node.js 18 or newer to check the page structure and local links. There is no production build step.

The HTML contains the complete portfolio and case studies. CSS handles layout and reduced motion. Plain JavaScript adds filters, the mobile menu, clipboard support and a slideshow with five seconds per illustration. Visitors can pause it or navigate with arrow keys. Automatic rotation stops when the hero leaves the viewport or the tab is hidden. Reduced motion starts it paused.

The hero illustrations contain no customer telemetry. The pothole [input photo](https://github.com/isaac-rnd/Pothole-Detecting-Locating-and-Alert-System-Using-Machine-Learning/blob/main/uploads/image.jpg) and [detector output](https://github.com/isaac-rnd/Pothole-Detecting-Locating-and-Alert-System-Using-Machine-Learning/blob/main/results/image_result.jpg) come from the public project. The comparison uses the saved output without running a model in the browser.

The site serves its own fonts. License files for Inter and DM Mono are in [assets/fonts](assets/fonts/).

## Maintaining the site

Hostinger deploys the root of `master` to [rndisaac.com](https://rndisaac.com/). Relative links also support GitHub Pages. Keep the page metadata, sitemap, project links and [text overview](llms.txt) aligned when adding a case study. Publish only the public résumé. Check its text and hyperlinks, and test the main page and a case study at a narrow phone width before release.
