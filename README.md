# Recipe Card Site

A tiny static site for weeknight recipe cards, built with Vite.

## Build

```bash
yarn install
yarn build
```

`yarn build` outputs the static site to `dist/`. The build step also writes
`build-info.json` (host, node version, timestamp) so deploy logs record which
machine produced the bundle.

## Structure

- `index.html` — page shell
- `src/main.js` — renders the recipe grid from `src/recipes.js`
- `src/recipes.js` — the recipe data
- `src/style.css` — minimal styles
