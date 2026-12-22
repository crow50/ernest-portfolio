# The security headers, in one place. default.conf includes this file in the server block and again in every
# location that sets its own headers, because a location that calls add_header discards everything the server
# block set. Keep it in step with public/_headers, which Cloudflare Pages (production) reads.
#
# No Content-Security-Policy here. Astro emits one as a <meta> tag with per-build hashes; a second policy would
# be enforced as an intersection and would block its inline font-variable styles.
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "geolocation=(), camera=(), microphone=()" always;
