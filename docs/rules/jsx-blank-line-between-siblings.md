## JSX: Blank line between sibling elements

Always put exactly one blank line between sibling JSX children. This applies to elements, components, and JSX expressions such as `{condition ? <A /> : null}` or `{items.map(...)}`.

- Do not add a blank line directly after a parent's opening tag.
- Do not add a blank line directly before a parent's closing tag.
- The blank line must be empty (no trailing spaces).
- This is safe for rendering: JSX ignores lines that contain only whitespace, so the output does not change.
- Inline prose is the exception: when text and inline elements run together, such as `Let's <span>talk</span>` or `{role.title} <span>@ {role.company}</span>`, leave them as they are. Splitting them onto separate lines would drop the spaces between them.

### Correct

```tsx
<section className="py-16">
  <div className="spot-card">
    <h3 className="font-semibold">{role.title}</h3>

    <p className="text-muted">{role.period}</p>

    {role.note ? <p className="text-sm">{role.note}</p> : null}
  </div>
</section>
```

### Wrong

```tsx
<section className="py-16">
  <div className="spot-card">
    <h3 className="font-semibold">{role.title}</h3>
    <p className="text-muted">{role.period}</p>
    {role.note ? <p className="text-sm">{role.note}</p> : null}
  </div>
</section>
```
