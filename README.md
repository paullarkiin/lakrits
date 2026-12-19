# Lakrits

Lakrits is a composable React UI component library and its documentation website, managed together as an npm workspace.

## Workspaces

- `packages/ui` — the `@lakrits/ui` component package and Storybook
- `apps/website` — the public Next.js website

## Development

Install all workspace dependencies from the repository root:

```bash
npm install
```

Run the website:

```bash
npm run dev
```

Run the UI library in Storybook:

```bash
npm run storybook
```

Build or lint every workspace:

```bash
npm run build
npm run lint
```
