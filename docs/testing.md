# Testing guide

## Automated checks

Run:

```sh
npm test
```

The suite checks required routes and assets, local links and asset references, redirect intent, join-form structure, and Cloudflare Function responses.

## Manual browser checks

For every user-facing change:

1. Check `/`, `/404.html`, `/poppet/`, and `/poppet/join`.
2. Use at least one narrow mobile viewport and one desktop viewport.
3. Navigate with the keyboard and confirm focus remains visible.
4. Confirm headings, labels, error messages, and consent text are understandable.
5. Check images for useful alternative text and sensible cropping.
6. Confirm there is no horizontal overflow.
7. Verify hidden public routes still follow the approved redirect policy.
8. Exercise form success and failure states without putting real personal data in test systems.

## Production smoke check

After an approved deployment, verify the deployed commit, key routes, redirects, and form method handling. Do not submit personal data merely to test availability.

