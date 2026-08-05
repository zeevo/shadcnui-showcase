<div align="center">
  <h1>shadcnui-showcase</h1>
  <p><strong>Render every shadcn/ui component and all of its variations in one grid.</strong></p>

<a href="https://www.npmjs.com/package/shadcnui-showcase"><img alt="npm version" src="https://img.shields.io/npm/v/shadcnui-showcase?style=flat-square"></a>

<br>
<br>

<img alt="Every shadcn/ui component and its variations rendered in a masonry grid" src="https://raw.githubusercontent.com/zeevo/shadcnui-showcase/main/packages/shadcnui-showcase/assets/showcase.png" width="900">

</div>

## Getting Started

```sh
npm install shadcnui-showcase
```

```tsx
"use client";

import { ShadcnUIShowcase } from "shadcnui-showcase";
import * as ui from "@/components/ui";

export default function Page() {
  return <ShadcnUIShowcase {...ui} />;
}
```

Components are matched by their shadcn export name. Only the ones you pass are rendered, so a partial install just produces a smaller grid.

## The barrel file

shadcn writes each component to its own file, so add an `index.ts` beside them that re-exports everything:

```ts
// components/ui/index.ts
export * from "./button";
export * from "./badge";
export * from "./card";
```

No barrel? Pass components directly instead:

```tsx
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

<ShadcnUIShowcase {...{ Button, Badge }} />;
```

Tailwind has to scan the package or the grid renders unstyled:

```css
@source "../node_modules/shadcnui-showcase/dist/**/*.js";
```

## What's inside

- **59 components**, each with its variants, sizes, and states
- **Your theme**: chrome is built from your own shadcn tokens, so it inherits light and dark mode
- **No runtime dependencies**, React 19+ as a peer

The Chart and Sonner cards are opt-in: re-export `Bar`, `BarChart`, `CartesianGrid`, and `XAxis` from `recharts`, and `toast` from `sonner`, to enable them.
