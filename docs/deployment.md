# Deployment guide

## Intended platform

The website is served by Cloudflare Pages from the public GitHub repository `outathq/out-at-website`.

## Expected configuration

| Setting | Expected value |
|---|---|
| Production branch | `main` (must be confirmed in Cloudflare) |
| Build command | None |
| Output directory | Repository root |
| Functions directory | `functions/` |
| Custom domain | `outat.co.uk` |
| Required secret | `JOIN_FORM_ENDPOINT` |

## Preview workflow

1. Open a focused pull request.
2. Confirm automated checks pass.
3. Review the Cloudflare preview URL on narrow and wide screens.
4. Test the join form only against an approved non-production destination, or use a documented test submission.
5. Record the preview URL and evidence in the pull request.

## Production workflow

1. Obtain approval to merge and deploy.
2. Merge the reviewed commit to the configured production branch.
3. Confirm Cloudflare reports a successful deployment for that commit.
4. Smoke-test `/`, `/404.html`, `/poppet/`, `/poppet/join`, and `/api/join` method handling.
5. Record the deployed commit and any operational follow-up.

## Rollback

Use Cloudflare's deployment history to redeploy the last known-good production version, then open a corrective pull request. Do not rewrite `main` or force-push a previous commit.

## Verification still required

- Cloudflare project name and owner.
- Actual connected production branch.
- Preview and production environment separation.
- Presence and ownership of `JOIN_FORM_ENDPOINT` in each environment.
- Access, alerting, and rollback responsibilities.

