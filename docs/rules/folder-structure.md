## Folder structure (src)

Code goes in one of three layers: routes, features, or shared folders.

```
src/
├── main.tsx      Vite entry: mounts the app
├── index.css     Tailwind and design tokens
├── app/          app shell and route table only
├── routes/       one folder per page, the entry point for that page
├── features/     one folder per feature, holds the main logic
├── components/   project-wide reusable components
├── hooks/        project-wide reusable hooks
├── types/        project-wide types
├── utils/        project-wide utils
└── constants/    project-wide constants, including the CV content
```

Create a shared folder when its first file arrives. Git does not keep empty folders.

Name files and folders in kebab-case (`repo-card.tsx`, `use-theme.ts`). Import across folders with the `@/` alias (`@/features/cv`) and inside a folder with relative paths (`./card`).

### 1. `app/` only wires routes

This is a Vite app with React Router, so there is no file-based routing. `app/app.tsx` is the web equivalent of an Expo Router `_layout.tsx`: it holds the page frame shared by every route (spotlight, header, footer, page transition) and the `<Routes>` table. Nothing else goes in `app/`.

### 2. `routes/<route>/` is the page's entry point

- Owns data: loading, saving, API calls and session state (for example `routes/projects/fetch-public-repos.ts`).
- Owns the page frame: the page heading and the section that wraps it.
- Composes features and passes them data and callbacks through props.
- Exports the page from `index.ts` as a named `<Name>Route`.

### 3. `features/<feature>/` holds the main logic

- One folder per feature. A route can use many features.
- Anything only this feature needs lives inside it: `components/`, `hooks/`, `utils/`, `types.ts`, `constants.ts`.
- `index.ts` is the feature's only public entry. Import `@/features/projects`, never `@/features/projects/components/...`.
- A feature imports from shared folders and packages only, never from another feature or a route.
- Features do not load or save data. They get it from the route (or, for `site-shell`, from `app/`).

### 4. Shared folders are for code used in two or more places

Move code up to `components/`, `hooks/`, `types/`, `utils/` or `constants/` once a second route or feature needs it. Until then it stays in the feature.

### Correct

```
routes/projects/projects-route.tsx    imports @/features/projects
features/projects/index.ts            export {RepoBrowser} from './components/repo-browser'
features/cv/components/chip.tsx       only the cv feature uses it
components/reveal.tsx                 used by several features and routes
```

### Wrong

```
app/projects.tsx                      full page code in the app folder
features/projects/...                 imports @/features/cv or @/routes/projects
routes/projects/projects-route.tsx    imports @/features/projects/components/repo-card
components/repo-card.tsx              only used by one feature
```
