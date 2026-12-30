# StarSky Works 2.4

The public site builds from the root of main. Development pushes run checks and
produce a seven-day screenshot artifact. They do not publish Pages or the Worker.

## Local validation

Use Node 22 or later, esbuild 0.25.12, Python 3.12 and Playwright 1.56.0.
Set CHROME to the Chrome executable. Run from the repository root.

    sh checks/build.sh
    node --test _worker/contact.test.js
    python3 checks/metadata.py
    python3 checks/contact.py
    python3 checks/journeys.py
    python3 checks/webgl.py
    python3 checks/layout.py
    python3 checks/release.py

Set AXE to a local axe.min.js for WCAG checks. Set GITHUB_REF to
refs/heads/development for preview images. Browser fixtures intercept delivery,
video and metrics. They cannot prove inbox delivery, dashboard counts or search indexing.

## Publication and recovery

1. Record the current main SHA. The last production snapshot checked during
   development was 9a699f5c399225602463b2c5d781e7a9c51bfc3a. Confirm CNAME contains starskyworks.com.
2. Merge through a reviewed pull request. Preserve the current production CNAME.
   Do not replace main with development. The Pages settings and DNS are separate.
3. Check Pages deployment, then run availability.yml. Verify the canonical URL,
   www redirect, HTTP upgrade, robots.txt and sitemap. Test a direct project URL.
4. To roll back, revert the release merge on a recovery branch from current main
   using git revert -m 1 MERGE_SHA, or git revert COMMIT_SHA for a squash.
   Review the diff, preserve CNAME, run checks, then merge through a pull request.
   Do not reset history or delete the custom domain.
5. The Worker has its own release process. Before publishing it, confirm the
   ENQUIRY_LIMIT binding and test the Cloudflare client IP header in staging.
   Roll back the Worker separately using its previous deployment if necessary.

Keep full gallery PNGs alongside 800 px WebP previews. Each preview must stay
below 50 KB. Update matching cache versions in all entry pages and metadata tests
when changing the app bundle or stylesheet.
