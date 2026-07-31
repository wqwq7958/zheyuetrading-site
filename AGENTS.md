# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Approved ZHEYUE Redesign Direction

- Position ZHEYUE as a `Global Trading & Sourcing Company`, not a manufacturer.
- The company was established in 2015.
- Furniture is the primary visual and commercial category, followed by Doors & Windows, Pipes, Outdoor Furniture, and Custom Products.
- Emphasize global sourcing, the supplier network, custom solutions, export coordination, one-to-one service, and accompanied factory visits.
- The primary target markets are the USA, Europe, the Middle East, and Australia.
- Use `https://www.meitongjc.com/en` only as a composition reference: large photography, white space, restrained navigation, product presentation, company facts, and project imagery.
- Do not copy the reference site's brand, text, images, factory positioning, or complex effects.
- Prefer a high-end white, navy, charcoal, and restrained warm-orange visual system with large real photographs and limited animation.
- Describe factory photographs as partner or supplier locations and never imply that ZHEYUE owns those factories without verified evidence.
