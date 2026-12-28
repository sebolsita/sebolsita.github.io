# StarSky Works enquiry service

Deploy this directory as a Cloudflare Worker. Keep the website on GitHub Pages. No changes to the site DNS or CNAME are needed for a workers.dev endpoint.

1. Run node --test. The tests mock both providers and never deliver email.
2. In Turnstile, register starskyworks.com as the widget hostname. In Resend, verify a sending domain and create a restricted sending API key.
3. Deploy with npx wrangler deploy from this directory. The server stays inactive until its bindings are configured. Add TURNSTILE_SITE_KEY, TURNSTILE_SECRET, RESEND_API_KEY, MAIL_FROM and MAIL_TO as Worker secrets. Use a verified sender and an inbox you control. PUBLIC_HOST is the browser hostname, not the Worker hostname.
4. Verify GET /api/config with the Origin header set to https://starskyworks.com. Only the public site key and optional analytics ID should be returned. Keep the secrets out of GitHub.
5. In the website source set workerOrigin in studio.js to the exact HTTPS Worker origin without a trailing slash. Rebuild app.min.js with the same esbuild settings and input order as the existing bundle. The command below runs in the website directory with esbuild installed.

    node -e "const fs=require('fs');process.stdout.write(['assets','renderer','content','media','motion','nova','journeys','studio'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\\n;\\n'))" | esbuild --minify --charset=utf8 --target=es2020 --loader=js > app.min.js

6. Test an authorised submission to the configured mailbox. Check reply-to and retry behaviour. The UI confirms provider acceptance only. Disable the direct option by removing the Worker key binding or reverting the frontend switch. WhatsApp and email drafts work independently.
