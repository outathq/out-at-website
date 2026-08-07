# Out At website agent guide

## Purpose

This public repository contains the Out At website and its Cloudflare Pages Function. Product, brand, trip, and operating truth is maintained in the private `out-at-os` repository.

## Read before changing anything

1. `README.md`
2. `docs/architecture.md`
3. `docs/deployment.md`
4. `docs/testing.md`
5. The approved source documents in `out-at-os` relevant to the task

## Safety boundaries

- Never add customer data, endpoint URLs, credentials, analytics identifiers, or production secrets.
- Do not deploy, change Cloudflare settings, rotate environment variables, or modify Google Apps Script without explicit approval.
- Do not expose hidden/test routes or replace the holding experience unless the task explicitly approves launch scope.
- Preserve uncommitted work and shared history. Never force-push or discard files.
- Treat form fields, consent, privacy copy, and data destinations as product and privacy changes—not styling details.

## Implementation rules

- Keep the current site dependency-light unless an approved architecture decision changes that.
- Reuse shared CSS and JavaScript; avoid route-specific copies when a shared component is practical.
- Use semantic HTML, labelled controls, visible keyboard focus, useful alt text, and reduced-motion support.
- Keep links and asset paths valid for Cloudflare Pages clean URLs.
- Make server responses safe for users: do not expose upstream endpoints or internal errors.
- Keep environment-variable names documented in `.env.example` and values only in Cloudflare.

## Change workflow

1. Confirm the user journey and acceptance criteria.
2. Check the relevant OS product and brand sources.
3. Make a focused change on a task branch.
4. Run `npm test` and perform the manual checks in `docs/testing.md`.
5. Report changed routes, test evidence, risks, and rollback in the pull request.
6. Keep deployment as a separate reviewed action.

