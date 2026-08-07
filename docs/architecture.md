# Website architecture

## Overview

The site is intentionally small: static HTML, shared CSS and JavaScript, Cloudflare Pages redirects, and one serverless form endpoint.

```text
Browser
  |-- HTML / CSS / images
  |-- assets/join-form.js
  |       |
  |       v
  +-- POST /api/join
          |
          v
  Cloudflare Pages Function
          |
          v
  Google Apps Script endpoint
```

## Important paths

- `/` is the public holding page while launch scope remains undecided.
- `/poppet/` contains the fuller test experience.
- `/poppet/join` is the active test join journey.
- `functions/api/join.js` handles form forwarding.
- `_redirects` controls deliberately hidden public routes.
- `assets/` contains shared presentation and client behaviour.

## Trust boundaries

- Browser input is untrusted.
- The Cloudflare function is the boundary between public input and the private Apps Script endpoint.
- `JOIN_FORM_ENDPOINT` must exist only in Cloudflare environment configuration.
- Google Sheets is an operational data store, not part of this public repository.

## Related source of truth

Approved product intent, brand guidance, journeys, and system context live in the private `out-at-os` repository. Public code should implement that context without copying private operating material into this repository.

