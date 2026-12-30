# Enquiry worker candidate

The public site runs on GitHub Pages. This directory is separate from the Pages build. No workflow in this repository deploys the Worker.

Compare the active starsky-enquiries deployment with this candidate before publishing. Retain the production secrets TURNSTILE_SECRET and RESEND_API_KEY and the existing MAIL_FROM, MAIL_TO and TURNSTILE_SITE_KEY variables. The rate limiter uses the Cloudflare client address after successful challenge verification. The proposed limit is five valid enquiries per minute per address, local to the Cloudflare location. Confirm that namespace 21421 is unused by other limiters before deploying with an authenticated Wrangler session.

Run node --test contact.test.js here. After deployment verify the configuration with the production Origin and check a real enquiry with an approved recipient. No form data or email address is recorded by the tests.
