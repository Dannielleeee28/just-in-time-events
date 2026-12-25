# Where does each thing go?

| I want to...            | Go to                                  |
|-------------------------|----------------------------------------|
| Change wording          | `src/data/content.ts`                  |
| Change cards or photos  | `src/data/home.ts`                     |
| Change menu or contacts | `src/data/site.ts`                     |
| Change colors, fonts    | `src/styles/tokens.css`                |
| Change one section      | Tailwind classes in its component      |
| Add or reorder sections | `src/pages/index.astro`                |
| Change animations       | `src/styles/animations.css`            |

Rules: no new text inside components; JavaScript uses `data-*`; state classes start with `is-`.

Shared pieces live in `src/components/ui`: Section, SectionHeader, Button. Data shapes are in `src/types.ts`.

Breakpoints (from the original design): 480, 768, 920 (menu), 960 and 1024px.
