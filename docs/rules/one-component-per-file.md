## One component per file

Each `.tsx` file holds exactly one React component. Do not declare a second component in the same file, not even a small private helper.

- Name the file after its component in kebab-case: `RepoCard` lives in `repo-card.tsx`.
- A helper component that only one component uses still gets its own file, next to it in the same `components/` folder.
- A file may also hold the component's own `Props` type. Constants, utils and types used by more than one file go in their own files (`constants.ts`, `utils/`, `types.ts`).
- Files without components, such as `constants.tsx` holding JSX icon paths, are fine.

### Correct

```
features/projects/components/repo-card.tsx      export function RepoCard
features/projects/components/icon-link.tsx      export function IconLink
features/projects/components/language-dot.tsx   export function LanguageDot
```

### Wrong

```tsx
// repo-card.tsx
export function RepoCard({repo}: RepoCardProps) {
  // ...
}

function IconLink({href, label, children}: IconLinkProps) {
  // ...
}
```
