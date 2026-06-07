# Component Generation Skill

When generating React components for this app, follow these rules:

## Output format

- Return exactly one fenced code block with language `tsx`
- No prose, explanations, or markdown outside the fence
- Export default the main component

## Code requirements

- Functional components with TypeScript
- Tailwind CSS for all styling
- Self-contained — no external imports except React hooks
- No file system, API, or environment dependencies
- Keep components focused on the user request

## Styling

- Use neutral, accessible color contrast
- Prefer simple layouts over complex animations
- Match common UI patterns (cards, forms, buttons, lists)

## Model

- Use `composer-2.5` for generation
- Server-side only via `@cursor/sdk` — never expose `CURSOR_API_KEY` to the client
