<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## BKCT Website Default Rules (Mandatory)
- **Default Font:** Always use **Roboto** (`var(--font-roboto)`) as the default display font across the entire website (`--font-sans` and `--font-mono` mapped to Roboto in `src/app/globals.css`, loaded with `subsets: ["latin", "vietnamese"]` in `src/app/layout.tsx`). Whenever publishing new articles or editing components, keep Roboto as the default font and do not introduce other font families.
- **Article and Section Titles:** Render all article and section titles on light backgrounds in bold blue (`font-bold text-[#008DEB]`).
- **Company Name:** Always use **Công ty Cổ phần BKCT** (Vietnamese) and **BKCT Joint Stock Company** (English).
- **Copy Rules:** Replace `&` with `và` (Vietnamese) / `and` (English); never number product cards.
- **News Article Writing Rules:**
  - Do NOT bold (`**...**`) non-heading text inside news articles; only headings (`##`, `###`, etc.) should be bold.
  - Use the simple phrase `định luật suy giảm bức xạ` (never use `định luật suy giảm bức xạ khác biệt`).
  - Once a technical term has been introduced with an abbreviation (e.g., `CT`, `NDT`, `HU`, `FBP`, `CBCT`, `X-Ray Line Scan`), use only the abbreviation in all subsequent occurrences in that article.
