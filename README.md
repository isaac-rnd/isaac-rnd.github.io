# Isaac A

[Portfolio](https://isaac-rnd.github.io/) · [Public résumé](https://isaac-rnd.github.io/Isaac-A-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/rndisaac/)

I build tools for AI coding agents and work on roadworks detection for Mercedes-Benz at msg global solutions.

## Engineering notes

- [An invoice that was one cent short](work/agent-registry.html) shows why a coding agent needs the original rounding rule when a test fixture contains the same bug as the code.
- [Roadworks detection](work/roadworks.html) covers map-side spatial matching, direction of travel and a race between Flink cleanup and result delivery.
- [Predictive maintenance](work/predictive-maintenance.html) separates machine learning classification from language model report generation.
- [Standing Rule](work/standing-rule.html) compares coding agents with and without explicit links to business rules.

## Development

Run `npm ci` and `npm run dev` to preview at [localhost:3000](http://localhost:3000). Any static server can also serve the repository root. Run `npm test` with Node.js 18 or newer to check the page structure and local links. There is no production build step.

The HTML contains the complete portfolio and case studies. CSS handles layout and reduced motion. Plain JavaScript adds filters, the mobile menu, clipboard support and a manually controlled set of illustrations. The artwork is illustrative. It contains no customer telemetry.

The site serves its own fonts. License files for Inter and DM Mono are in [assets/fonts](assets/fonts/).

## Maintaining the site

Keep the page metadata, sitemap, project links and [text overview](llms.txt) aligned when adding a case study. Publish only the public résumé. Check its text and hyperlinks, and test the main page and a case study at a narrow phone width before release.
