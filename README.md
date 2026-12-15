# stackspan-demo

A small Next.js storefront that [Stackspan](https://github.com/devinvasavong/stackspan) releases in the hackathon demo. Its code is disposable and holds no secrets or real data.

## What Stackspan runs here

- `.github/workflows/stackspan-ci.yml`: build, unit tests, dependency scan, integration tests, migration compatibility and the data migration check.
- `.github/workflows/stackspan-preview.yml`: AWS Amplify preview deployment and health check.
- `stackspan.policy.yml`: the release policy.

Stackspan starts these workflows itself, always from `main`. See the Stackspan repository's `templates/repository/README.md` for the Amplify and IAM setup the preview workflow needs.

## Demo scenarios

Each scenario is an open pull request:

- `demo/a-presentation`: a presentation-only change. Stackspan plans the baseline checks.
- `demo/b-checkout-migration`: a schema migration and a checkout API change. The data migration check finds the problem and the plan is revised.
- `demo/c-vulnerable-dependency`: pins a dependency with a known high-severity advisory. The dependency scan blocks the release.

## Local development

```sh
npm ci
npm run dev                # http://localhost:3000
npm test                   # unit tests
npm run test:integration   # checkout API tests
DATABASE_URL=postgres://… npm run db:migrate
```

The preview health check calls `/api/health`.

## License

Source-available under the [PolyForm Noncommercial License 1.0.0](./LICENSE.md). Noncommercial use only.
