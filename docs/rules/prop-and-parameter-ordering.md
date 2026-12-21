## Ordering: props, parameters, and arguments

Order props, parameters, and arguments in four groups, always in this order:

1. `key` first.
2. Regular values (data, flags, config, styles, refs).
3. Callbacks (any function value, such as `onClick`, `onChange`, `renderItem`, `getLabel`).
4. `children` always last.

Inside each group, sort the lines from shortest to longest ("christmas tree"), the same length logic as imports. Sort each group on its own, never the whole list as one. When two lines have the same length, sort them alphabetically.

This repo has no lint rule for this yet, so check it by hand in review. It applies to:

- JSX props. A `{...spread}` splits the props, and each side is checked on its own, because moving a prop across a spread changes which value wins.
- Destructured object parameters, such as `function Card({id, title, onClick})`.
- Members of types and interfaces whose name ends in `Props` or `Options`.

A prop counts as a callback when its name starts with `on`, `render` or `get` followed by a capital letter, or when its value is an inline function. So `className={({isActive}) => ...}` on a React Router `NavLink` is a callback and goes after the regular values.

### Where this applies

- JSX props.
- Destructured props and object parameters, such as `function Card({ ... })`.
- Type and interface members for props and options objects.
- Object literals passed as options, such as Motion's `transition`, `initial` and `viewport` objects, `fetch` init objects and `addEventListener` options.
- Positional parameters when you write a new function. Do not reorder the positional parameters of an existing function unless you also update every call site, because that changes its API. A call must follow the function's signature.

### Correct

```tsx
<Card
  key={item.id}
  id={item.id}
  title={item.title}
  isDisabled={isDisabled}
  onClick={handleClick}
  onDoubleClick={handleDoubleClick}
>
  <p>{item.description}</p>
</Card>
```

```tsx
type CardProps = {
  id: string;
  title: string;
  isDisabled?: boolean;
  onClick: () => void;
  onDoubleClick?: () => void;
  children: React.ReactNode;
};

function Card({
  id,
  title,
  isDisabled,
  onClick,
  onDoubleClick,
  children,
}: CardProps) {
  // ...
}
```

### Wrong

```tsx
<Card
  onClick={handleClick}
  title={item.title}
  key={item.id}
  isDisabled={isDisabled}
  onDoubleClick={handleDoubleClick}
  id={item.id}
>
  <p>{item.description}</p>
</Card>
```

```tsx
type CardProps = {
  children: React.ReactNode;
  onClick: () => void;
  isDisabled?: boolean;
  id: string;
  onDoubleClick?: () => void;
  title: string;
};
```

Also wrong: sorting the whole list by length, which mixes callbacks in with regular values.

```tsx
<Card
  key={item.id}
  id={item.id}
  title={item.title}
  onClick={handleClick}
  isDisabled={isDisabled}
  onDoubleClick={handleDoubleClick}
/>
```
