# Project rules

- Public upload limits, retention, support destination and free-start destination live in `src/lib/public-offer.ts`; reuse them in offer surfaces to prevent contradictory promises without changing processing enforcement.
- Serve the site's existing variable fonts from `public/fonts` with local `@font-face` declarations; avoid external font stylesheets so first paint does not depend on a third-party CSS request.