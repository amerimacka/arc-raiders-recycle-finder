# Codex Instructions (read first)

## Working style
- Always propose a plan before edits.
- Make small, safe changes with clear diffs.
- After changes, run:
  - npm run build:data (if data logic touched)
  - npm run dev (or npm run build) and fix errors.

## Coding rules
- Use TypeScript in src/.
- Keep API responses stable (don’t break existing UI).
- Prefer simple, deterministic logic.
- Avoid adding heavy dependencies unless necessary.

## Data rules
- The RaidTheory schema may vary across items.
- Handle missing/nullable fields safely.
- Localize using English by default, but keep full localization data if possible.
- Resolve local images by file existence; fallback to placeholder.
