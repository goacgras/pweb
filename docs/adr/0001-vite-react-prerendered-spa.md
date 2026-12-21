# Vite + React SPA with build-time prerender, not TanStack Start

The site is a static one-pager hosted on S3 behind CloudFront, and it needs SEO and link previews. We use Vite + React + TypeScript and prerender the page to static HTML at build time. This is simpler and more stable than a full-stack framework that would sit unused without a server.

## Considered Options

- **TanStack Start with static prerendering**: would work on S3 and keeps server functions available. Rejected because it is newer with a faster-changing API, and no backend is planned. Any future backend would be a separate AWS service (Lambda + API Gateway) either way.

## Consequences

- Revisit if a real backend need appears or the site grows many routes. TanStack Router can be added to the Vite setup before then.
