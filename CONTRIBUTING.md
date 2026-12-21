# Contributing to Gainflow Design

Use Node.js 26 and npm to work on the CLI. The published package runs on Node.js 20 and newer.

```sh
npm ci --ignore-scripts
npm run typecheck
npm test
npm run build
node dist/cli.js --demo
```

Tests use local fixtures and a loopback HTTP server. No test requires a Gainflow key or makes a live brand lookup.

## Where to start

- `src/domain.ts` handles arguments, domains and errors.
- `src/client.ts` requests Markdown and logo data. `src/retry.ts` handles retry timing.
- `src/cli.ts` coordinates streams and output files. `src/index.ts` defines the public exports.
- `examples/gainflow/DESIGN.md` is the sample included in the npm package. It intentionally omits account-specific links.

Keep changes focused. Add a test that reproduces the problem and update the CLI guide examples if behavior changes. Preserve the separation between Markdown on stdout and diagnostic output on stderr. Keep runtime dependencies at zero.

## Reporting unexpected output

Include the CLI version, Node.js version, operating system, a minimal command and the expected and actual output. If a public site is safe to share, include the domain and the specific role or token that looks wrong. Avoid attaching complete brand responses. Remove API keys, publishable tokens, request headers and private URLs.

For vulnerabilities, follow [the security policy](SECURITY.md).
