# AI Regulation World Map

Interactive Next.js app for exploring AI-specific legislation, regulations, executive orders, frameworks, guidance, and bills across jurisdictions.

The current dataset is a small verified seed sample. It is not comprehensive and is not legal advice.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Update the regulation dataset

Seed records live in `src/data/regulations.ts`.

When adding or changing a record:

- Verify the source against the original legal instrument or an official government page.
- Keep `originalUrl`, `sourceUrl`, `sourceType`, and `lastVerified` current.
- Use ISO date strings such as `2026-05-18`.
- Add valid `latitude` and `longitude`; records with invalid coordinates are kept in the list but skipped on the globe.
- Do not add unverified legal claims. Use `status: "unknown"` if status cannot be confirmed.

The `AIRegulation` model is defined in the same file and can be extended when the app moves beyond the MVP.

## Future improvements

- Add a database.
- Add an admin panel.
- Add a source verification workflow.
- Add a timeline view.
- Add country profile pages.
- Add a comparison table.
- Add citation and export features.
